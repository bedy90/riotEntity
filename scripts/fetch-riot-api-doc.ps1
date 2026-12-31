<#
.SYNOPSIS
    Récupère et parse la doc d'une API Riot Developer Portal (developer.riotgames.com)
    en Markdown compact, sans passer par le rendu JS du portail.

.DESCRIPTION
    Le portail (SPA Vue) charge le contenu de chaque API via un endpoint JSON interne :
    https://developer.riotgames.com/api-details/{api-slug}
    qui répond { "html": "<...doc HTML échappée...>" } sans authentification requise.
    Ce script télécharge ce HTML, le parse (regex ciblées sur le gabarit stable du portail)
    et produit un Markdown listant, par opération : méthode HTTP, path, paramètres,
    DTO de retour (nom + champs Name/Type/Description), et codes d'erreur.

.PARAMETER Api
    Slug de l'API tel qu'utilisé dans l'URL du portail, ex: "league-v4", "tft-league-v1", "account-v1".

.PARAMETER Method
    Optionnel : filtre sur le nom de la méthode (ex: "getLeagueEntriesByPUUID") ou sur un bout du path.

.PARAMETER OutFile
    Optionnel : chemin explicite où écrire le Markdown généré, à la place de l'emplacement
    automatique par défaut (documentation/riot-api-snapshots/{Api}_{date}.md).

.PARAMETER NoSave
    N'écrit aucun fichier : affiche seulement sur stdout.

.EXAMPLE
    .\fetch-riot-api-doc.ps1 -Api league-v4
    .\fetch-riot-api-doc.ps1 -Api tft-league-v1 -Method getLeagueEntries -NoSave
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$Api,

    [string]$Method,

    [string]$OutFile,

    [switch]$NoSave
)

$ErrorActionPreference = 'Stop'

function ConvertFrom-HtmlEntities([string]$s) {
    if ($null -eq $s) { return '' }
    return [System.Net.WebUtility]::HtmlDecode($s).Trim()
}

function ConvertTo-PlainText([string]$s) {
    if ($null -eq $s) { return '' }
    return (ConvertFrom-HtmlEntities ($s -replace '<[^>]+>', ' ')) -replace '\s+', ' '
}

# --- 1. Récupération du HTML brut (JSON wrapper) ---
$uri = "https://developer.riotgames.com/api-details/$Api"
$resp = Invoke-WebRequest -UseBasicParsing -Uri $uri -UserAgent "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
if ($resp.StatusCode -ne 200) {
    throw "HTTP $($resp.StatusCode) pour $uri"
}
$json = $resp.Content | ConvertFrom-Json
$html = $json.html
if (-not $html) {
    throw "Pas de champ 'html' dans la réponse pour '$Api' — l'API existe-t-elle sous ce slug ?"
}

# --- 2. Découpage par opération (chaque <li class="xxx operation" id="_methodName">) ---
$opPattern = '<li class="(?<verb>get|post|put|delete|patch|head) operation"\s+id="_(?<opid>[^"]+)"[^>]*>(?<body>[\s\S]*?)(?=<li class="(?:get|post|put|delete|patch|head) operation"|$)'
$ops = [regex]::Matches($html, $opPattern)

if ($ops.Count -eq 0) {
    throw "Aucune opération trouvée pour '$Api' — structure HTML inattendue (le gabarit du portail a peut-être changé)."
}

$snapshotDate = Get-Date -Format 'yyyy-MM-dd'

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("# $Api")
[void]$sb.AppendLine()
[void]$sb.AppendLine("> Snapshot genere le $snapshotDate depuis $uri")
[void]$sb.AppendLine("> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.")
[void]$sb.AppendLine()

foreach ($op in $ops) {
    $verb = $op.Groups['verb'].Value.ToUpper()
    $opid = $op.Groups['opid'].Value
    $body = $op.Groups['body'].Value

    if ($Method -and ($opid -notlike "*$Method*") -and ($body -notmatch [regex]::Escape($Method))) {
        continue
    }

    $path = ''
    if ($body -match '<span class="path">\s*<a[^>]*>(?<p>[^<]+)</a>') { $path = ConvertFrom-HtmlEntities $Matches['p'] }

    $summary = ''
    if ($body -match '<ul class="options">\s*<li><a[^>]*>(?<s>[^<]+)</a>') { $summary = ConvertFrom-HtmlEntities $Matches['s'] }

    [void]$sb.AppendLine("## $verb $path")
    if ($summary) { [void]$sb.AppendLine("$summary") }
    [void]$sb.AppendLine()

    # --- Return value ---
    if ($body -match 'Return value:\s*(?<r>[^<]+)<') {
        [void]$sb.AppendLine("**Return:** $(ConvertFrom-HtmlEntities $Matches['r'])")
        [void]$sb.AppendLine()
    }

    # --- Path/Query parameters ---
    foreach ($paramKind in @('Path Parameters', 'Query Parameters')) {
        $pPattern = "<h4>$paramKind</h4>[\s\S]*?<tbody class=`"operation-params`">(?<rows>[\s\S]*?)</tbody>"
        if ($body -match $pPattern) {
            $rows = [regex]::Matches($Matches['rows'], '<tr>\s*<td class="code">\s*(?<name>\S+)\s*(?<req><div class="required">[^<]*</div>)?[\s\S]*?<span class="model-signature">\s*(?<type>[^<\s]+)\s*</span>[\s\S]*?<td>(?<desc>[\s\S]*?)</td>\s*</tr>')
            if ($rows.Count -gt 0) {
                [void]$sb.AppendLine("**${paramKind}:**")
                foreach ($r in $rows) {
                    $req = if ($r.Groups['req'].Success) { ' (required)' } else { '' }
                    $desc = ConvertTo-PlainText $r.Groups['desc'].Value
                    [void]$sb.AppendLine("- ``$($r.Groups['name'].Value)``: $($r.Groups['type'].Value)$req $desc")
                }
                [void]$sb.AppendLine()
            }
        }
    }

    # --- DTO tables (h5 = nom du DTO, suivi d'un <table class="table"> Name/Data Type/Description) ---
    # Riot insere parfois une phrase de description entre le </h5> et le <br/><table> (ex: champion-mastery-v4) :
    # on tolere tout contenu entre les deux, tant qu'on ne traverse pas un <h5> suivant (sinon mauvaise attribution).
    $dtoPattern = '<h5[^>]*>(?<name>[^<]+)</h5>(?:(?!<h5)[\s\S])*?<table class="table">\s*<thead>\s*<tr>\s*<th>Name</th>[\s\S]*?</thead>\s*<tbody>(?<rows>[\s\S]*?)</tbody>'
    $dtos = [regex]::Matches($body, $dtoPattern)
    foreach ($dto in $dtos) {
        $dtoName = ConvertFrom-HtmlEntities $dto.Groups['name'].Value
        [void]$sb.AppendLine("**DTO ${dtoName}:**")
        [void]$sb.AppendLine()
        [void]$sb.AppendLine("| Name | Type | Description |")
        [void]$sb.AppendLine("|---|---|---|")
        $rows = [regex]::Matches($dto.Groups['rows'].Value, '<tr>\s*<td>(?<name>[^<]+)</td>\s*<td>\s*(?<type>[\s\S]*?)\s*</td>\s*<td>(?<desc>[\s\S]*?)</td>\s*</tr>')
        foreach ($r in $rows) {
            $name = ConvertFrom-HtmlEntities $r.Groups['name'].Value
            $type = ConvertTo-PlainText $r.Groups['type'].Value
            $desc = ConvertTo-PlainText $r.Groups['desc'].Value
            [void]$sb.AppendLine("| $name | $type | $desc |")
        }
        [void]$sb.AppendLine()
    }

    # --- Response Errors ---
    if ($body -match '<h4>Response Errors</h4>\s*<table class="table">\s*<thead>[\s\S]*?</thead>\s*<tbody>(?<rows>[\s\S]*?)</tbody>') {
        $rows = [regex]::Matches($Matches['rows'], '<tr[^>]*>\s*<td>(?<code>\d+)</td>\s*<td>(?<reason>[^<]+)</td>')
        if ($rows.Count -gt 0) {
            [void]$sb.AppendLine("**Erreurs:** " + (($rows | ForEach-Object { "$($_.Groups['code'].Value)=$(ConvertFrom-HtmlEntities $_.Groups['reason'].Value)" }) -join ', '))
            [void]$sb.AppendLine()
        }
    }

    [void]$sb.AppendLine('---')
    [void]$sb.AppendLine()
}

$output = $sb.ToString()
Write-Output $output

if (-not $NoSave) {
    if (-not $OutFile) {
        $snapshotDir = Join-Path $PSScriptRoot '..\documentation\riot-api-snapshots'
        if (-not (Test-Path $snapshotDir)) { New-Item -ItemType Directory -Path $snapshotDir -Force | Out-Null }
        $OutFile = Join-Path $snapshotDir "${Api}_${snapshotDate}.md"
    }
    $output | Out-File -Encoding utf8 $OutFile
    Write-Output "--- Sauvegarde : $OutFile ---"
}
