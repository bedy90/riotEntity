# league-exp-v4

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/league-exp-v4
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /lol/league-exp/v4/entries/{queue}/{tier}/{division}
Get all the league entries.

**Return:** Set[LeagueEntryDTO]

**Path Parameters:**
- `queue`: string (required) Note that the queue value must be a valid ranked queue.
- `tier`: string (required) 
- `division`: string (required) 

**Query Parameters:**
- `page`: int (required) Defaults to 1. Starts with page 1.

**DTO LeagueEntryDTO:**

| Name | Type | Description |
|---|---|---|
| leagueId | string |  |
| summonerId | string | Player's summonerId (Encrypted) |
| puuid | string | Player's encrypted puuid. |
| queueType | string |  |
| tier | string |  |
| rank | string | The player's division within a tier. |
| leaguePoints | int |  |
| wins | int | Winning team on Summoners Rift. First placement in Teamfight Tactics. |
| losses | int | Losing team on Summoners Rift. Second through eighth placement in Teamfight Tactics. |
| hotStreak | boolean |  |
| veteran | boolean |  |
| freshBlood | boolean |  |
| inactive | boolean |  |
| miniSeries | MiniSeriesDTO |  |

**DTO MiniSeriesDTO:**

| Name | Type | Description |
|---|---|---|
| losses | int |  |
| progress | string |  |
| target | int |  |
| wins | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


