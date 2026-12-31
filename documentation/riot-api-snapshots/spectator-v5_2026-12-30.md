# spectator-v5

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/spectator-v5
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /lol/spectator/v5/active-games/by-summoner/{encryptedPUUID}
Get current game information for the given puuid.

**Return:** CurrentGameInfo

**Path Parameters:**
- `encryptedPUUID`: string (required) The puuid of the summoner.

**DTO CurrentGameInfo:**

| Name | Type | Description |
|---|---|---|
| gameId | long | The ID of the game |
| gameType | string | The game type |
| gameStartTime | long | The game start time represented in epoch milliseconds |
| mapId | long | The ID of the map |
| gameLength | long | The amount of time in seconds that has passed since the game started |
| platformId | string | The ID of the platform on which the game is being played |
| gameMode | string | The game mode |
| bannedChampions | List[ BannedChampion ] | Banned champion information |
| gameQueueConfigId | long | The queue type (queue types are documented on the Game Constants page) |
| observers | Observer | The observer information |
| participants | List[ CurrentGameParticipant ] | The participant information |

**DTO BannedChampion:**

| Name | Type | Description |
|---|---|---|
| pickTurn | int | The turn during which the champion was banned |
| championId | long | The ID of the banned champion |
| teamId | long | The ID of the team that banned the champion |

**DTO Observer:**

| Name | Type | Description |
|---|---|---|
| encryptionKey | string | Key used to decrypt the spectator grid game data for playback |

**DTO CurrentGameParticipant:**

| Name | Type | Description |
|---|---|---|
| championId | long | The ID of the champion played by this participant |
| perks | Perks | Perks/Runes Reforged Information |
| profileIconId | long | The ID of the profile icon used by this participant |
| bot | boolean | Flag indicating whether or not this participant is a bot |
| teamId | long | The team ID of this participant, indicating the participant's team |
| puuid | string | The encrypted puuid of this participant. null when the player is anonym. |
| spell1Id | long | The ID of the first summoner spell used by this participant |
| spell2Id | long | The ID of the second summoner spell used by this participant |
| gameCustomizationObjects | List[ GameCustomizationObject ] | List of Game Customizations |

**DTO Perks:**

| Name | Type | Description |
|---|---|---|
| perkIds | List[long] | IDs of the perks/runes assigned. |
| perkStyle | long | Primary runes path |
| perkSubStyle | long | Secondary runes path |

**DTO GameCustomizationObject:**

| Name | Type | Description |
|---|---|---|
| category | string | Category identifier for Game Customization |
| content | string | Game Customization content |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


