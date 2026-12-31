# lol-status-v4

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/lol-status-v4
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /lol/status/v4/platform-data
Get League of Legends status for the given platform.

**Return:** PlatformDataDto

**DTO PlatformDataDto:**

| Name | Type | Description |
|---|---|---|
| id | string |  |
| name | string |  |
| locales | List[string] |  |
| maintenances | List[ StatusDto ] |  |
| incidents | List[ StatusDto ] |  |

**DTO StatusDto:**

| Name | Type | Description |
|---|---|---|
| id | int |  |
| maintenance_status | string | (Legal values: scheduled, in_progress, complete) |
| incident_severity | string | (Legal values: info, warning, critical) |
| titles | List[ ContentDto ] |  |
| updates | List[ UpdateDto ] |  |
| created_at | string |  |
| archive_at | string |  |
| updated_at | string |  |
| platforms | List[string] | (Legal values: windows, macos, android, ios, ps4, xbone, switch) |

**DTO ContentDto:**

| Name | Type | Description |
|---|---|---|
| locale | string |  |
| content | string |  |

**DTO UpdateDto:**

| Name | Type | Description |
|---|---|---|
| id | int |  |
| author | string |  |
| publish | boolean |  |
| publish_locations | List[string] | (Legal values: riotclient, riotstatus, game) |
| translations | List[ ContentDto ] |  |
| created_at | string |  |
| updated_at | string |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


