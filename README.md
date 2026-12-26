# Bedy90 - Riot entity
![GitHub package.json version (subfolder of monorepo)](https://img.shields.io/github/package-json/v/bedy90/riotEntity)

A simple library for obtaining entities related to the use of Riot's League of Legend API. 

![GitHub last commit (branch)](https://img.shields.io/github/last-commit/bedy90/riotEntity/dev)
![GitHub (Pre-)Release Date](https://img.shields.io/github/release-date-pre/bedy90/riotEntity?label=Last%20Release)

# Table of Contents
- [Bedy90 - Riot entity](#bedy90---riot-entity)
- [Table of Contents](#table-of-contents)
- [Features](#features)
- [Installation](#installation)
- [Login to Github registry package](#login-to-github-registry-package)
- [How to use](#how-to-use)
  - [Typing a DTO](#typing-a-dto)
  - [Validating a DTO](#validating-a-dto)
- [League of Legends API](#league-of-legends-api)
  - [API Versions](#api-versions)
- [Authors](#authors)

# Features
- Riot Developper API - Entity
- Entity Checker

# Installation
This is a **Node.js** module available through the npm registry.

Before installing, download and install **Node.js**. 
Node.js 22.0 or higher is required.

If this is a brand new project, make sure to create a package.json first with the `npm init` command.

# Login to Github registry package
Require PAT *(Personal access token)* for publish and using the package

1. Create `.npmrc` and add link with github registry
```
@bedy90:registry=https://npm.pkg.github.com/:_authToken={YOUR PAT}
```

2. Log on the registry
```bash
npm login --scope=@bedy90 --registry=https://npm.pkg.github.com
```
The username is main account username and the password is the PAT.

3. Install the package
Installation is done using the **npm install** command:
```bash
npm install @bedy90/riotEntity
```

# How to use

1. Install the module
2. Use the typed interfaces for compile-time shape checking, and/or the validators for runtime
   validation of data coming from the Riot API.

## Typing a DTO

```ts
import { IAccountDTO, ISummonerDTO } from '@bedy90/riotentity';

// Create IAccount DTO
let myObj: IAccountDTO = {
    gameName : "test",
    puuid: "test",
    tagLine: "#NA"
}

// Create ISummonerDTO DTO
let myObj2: ISummonerDTO = {
    accountId: "test",
    profileIconId: 1,
    revisionDate: 1,
    name: "test",
    id: "test",
    puuid: "test",
    summonerLevel: 10
}
```

## Validating a DTO

Every entity ships with a Zod-backed validator (`Validators.XxxValidator.validate(obj)`), returning
a Zod `SafeParseReturnType` (`result.success` + either `result.data` typed as the matching interface,
or `result.error` with the Zod issues) — useful to validate a raw response from the Riot API at
runtime, not just at compile time.

```ts
import { Validators } from '@bedy90/riotentity';

const result = Validators.AccountValidator.validate(rawApiResponse);

if (result.success) {
    // result.data is typed as Interfaces.IAccountDTO
    console.log(result.data.puuid);
} else {
    // result.error.issues lists every validation failure
    console.error(result.error.issues);
}
```

# League of Legends API
For more information about Riot's Developer API, please consult the official API access. : [link](https://developer.riotgames.com/apis)

## API Versions
| Route | Status |
|--|--|
| Account | ![Static Badge](https://img.shields.io/badge/implemented-v1-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Champion | ![Static Badge](https://img.shields.io/badge/implemented-v3-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Champion-Mastery | ![Static Badge](https://img.shields.io/badge/implemented-v4-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Clash | ![Static Badge](https://img.shields.io/badge/implemented-v1-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| League | ![Static Badge](https://img.shields.io/badge/implemented-v4-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| League-Exp | ![Static Badge](https://img.shields.io/badge/implemented-v4-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Lol Challenges | ![Static Badge](https://img.shields.io/badge/implemented-v1-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Lol Status | ![Static Badge](https://img.shields.io/badge/implemented-v4-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Match | ![Static Badge](https://img.shields.io/badge/implemented-v5-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Spectactor | ![Static Badge](https://img.shields.io/badge/implemented-v4-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| Summoner | ![Static Badge](https://img.shields.io/badge/implemented-v4-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| TFTLeague* | ![Static Badge](https://img.shields.io/badge/implemented-v1-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| TFTMatch | ![Static Badge](https://img.shields.io/badge/implemented-v1-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| TFTSpectactor* | ![Static Badge](https://img.shields.io/badge/implemented-v5-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| TFTStatus* | ![Static Badge](https://img.shields.io/badge/implemented-v1-blue?style=for-the-badge&label=implemented&labelColor=grey) |
| TFTSummoner* | ![Static Badge](https://img.shields.io/badge/implemented-v1-blue?style=for-the-badge&label=implemented&labelColor=grey) |

> *The TFT entity reuses the same shared (Common) schema as its League of Legends counterpart —
> summoner, league, spectator and status information.

# Authors

- [@MBelangerB](https://www.github.com/MBelangerB)
- [@Bedy90](https://www.github.com/Bedy90)

