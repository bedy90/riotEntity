# tft-league-v1

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/tft-league-v1
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /tft/league/v1/by-puuid/{puuid}
Get league entries in all queues for a given puuid

**Return:** Set[LeagueEntryDTO]

**Path Parameters:**
- `puuid`: string (required) 

**DTO LeagueEntryDTO:**

| Name | Type | Description |
|---|---|---|
| puuid | string | Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted) |
| leagueId | string | Not included for the RANKED_TFT_TURBO queueType. |
| queueType | string |  |
| ratedTier | string | Only included for the RANKED_TFT_TURBO queueType. (Legal values: ORANGE, PURPLE, BLUE, GREEN, GRAY) |
| ratedRating | int | Only included for the RANKED_TFT_TURBO queueType. |
| tier | string | Not included for the RANKED_TFT_TURBO queueType. |
| rank | string | The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType. |
| leaguePoints | int | Not included for the RANKED_TFT_TURBO queueType. |
| wins | int | First placement. |
| losses | int | Second through eighth placement. |
| hotStreak | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| veteran | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| freshBlood | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| inactive | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| miniSeries | MiniSeriesDTO | Not included for the RANKED_TFT_TURBO queueType. |

**DTO MiniSeriesDTO:**

| Name | Type | Description |
|---|---|---|
| losses | int |  |
| progress | string |  |
| target | int |  |
| wins | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /tft/league/v1/challenger
Get the challenger league.

**Return:** LeagueListDTO

**Query Parameters:**
- `queue`: string (required) Defaults to RANKED_TFT.

**DTO LeagueListDTO:**

| Name | Type | Description |
|---|---|---|
| leagueId | string |  |
| entries | List[ LeagueItemDTO ] |  |
| tier | string |  |
| name | string |  |
| queue | string |  |

**DTO LeagueItemDTO:**

| Name | Type | Description |
|---|---|---|
| freshBlood | boolean |  |
| wins | int | First placement. |
| miniSeries | MiniSeriesDTO |  |
| inactive | boolean |  |
| veteran | boolean |  |
| hotStreak | boolean |  |
| rank | string |  |
| leaguePoints | int |  |
| losses | int | Second through eighth placement. |
| puuid | string | Player's encrypted puuid. |

**DTO MiniSeriesDTO:**

| Name | Type | Description |
|---|---|---|
| losses | int |  |
| progress | string |  |
| target | int |  |
| wins | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /tft/league/v1/entries/{tier}/{division}
Get all the league entries.

**Return:** Set[LeagueEntryDTO]

**Path Parameters:**
- `tier`: string (required) 
- `division`: string (required) 

**Query Parameters:**
- `queue`: string (required) Defaults to RANKED_TFT.
- `page`: int (required) Defaults to 1. Starts with page 1.

**DTO LeagueEntryDTO:**

| Name | Type | Description |
|---|---|---|
| puuid | string | Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted) |
| leagueId | string | Not included for the RANKED_TFT_TURBO queueType. |
| queueType | string |  |
| ratedTier | string | Only included for the RANKED_TFT_TURBO queueType. (Legal values: ORANGE, PURPLE, BLUE, GREEN, GRAY) |
| ratedRating | int | Only included for the RANKED_TFT_TURBO queueType. |
| tier | string | Not included for the RANKED_TFT_TURBO queueType. |
| rank | string | The player's division within a tier. Not included for the RANKED_TFT_TURBO queueType. |
| leaguePoints | int | Not included for the RANKED_TFT_TURBO queueType. |
| wins | int | First placement. |
| losses | int | Second through eighth placement. |
| hotStreak | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| veteran | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| freshBlood | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| inactive | boolean | Not included for the RANKED_TFT_TURBO queueType. |
| miniSeries | MiniSeriesDTO | Not included for the RANKED_TFT_TURBO queueType. |

**DTO MiniSeriesDTO:**

| Name | Type | Description |
|---|---|---|
| losses | int |  |
| progress | string |  |
| target | int |  |
| wins | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /tft/league/v1/grandmaster
Get the grandmaster league.

**Return:** LeagueListDTO

**Query Parameters:**
- `queue`: string (required) Defaults to RANKED_TFT.

**DTO LeagueListDTO:**

| Name | Type | Description |
|---|---|---|
| leagueId | string |  |
| entries | List[ LeagueItemDTO ] |  |
| tier | string |  |
| name | string |  |
| queue | string |  |

**DTO LeagueItemDTO:**

| Name | Type | Description |
|---|---|---|
| freshBlood | boolean |  |
| wins | int | First placement. |
| miniSeries | MiniSeriesDTO |  |
| inactive | boolean |  |
| veteran | boolean |  |
| hotStreak | boolean |  |
| rank | string |  |
| leaguePoints | int |  |
| losses | int | Second through eighth placement. |
| puuid | string | Player's encrypted puuid. |

**DTO MiniSeriesDTO:**

| Name | Type | Description |
|---|---|---|
| losses | int |  |
| progress | string |  |
| target | int |  |
| wins | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /tft/league/v1/master
Get the master league.

**Return:** LeagueListDTO

**Query Parameters:**
- `queue`: string (required) Defaults to RANKED_TFT.

**DTO LeagueListDTO:**

| Name | Type | Description |
|---|---|---|
| leagueId | string |  |
| entries | List[ LeagueItemDTO ] |  |
| tier | string |  |
| name | string |  |
| queue | string |  |

**DTO LeagueItemDTO:**

| Name | Type | Description |
|---|---|---|
| freshBlood | boolean |  |
| wins | int | First placement. |
| miniSeries | MiniSeriesDTO |  |
| inactive | boolean |  |
| veteran | boolean |  |
| hotStreak | boolean |  |
| rank | string |  |
| leaguePoints | int |  |
| losses | int | Second through eighth placement. |
| puuid | string | Player's encrypted puuid. |

**DTO MiniSeriesDTO:**

| Name | Type | Description |
|---|---|---|
| losses | int |  |
| progress | string |  |
| target | int |  |
| wins | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /tft/league/v1/rated-ladders/{queue}/top
Get the top rated ladder for given queue

**Return:** List[TopRatedLadderEntryDto]

**Path Parameters:**
- `queue`: string (required) 

**DTO TopRatedLadderEntryDto:**

| Name | Type | Description |
|---|---|---|
| puuid | string | Player's encrypted puuid. |
| ratedTier | string | (Legal values: ORANGE, PURPLE, BLUE, GREEN, GRAY) |
| ratedRating | int |  |
| wins | int | First placement. |
| previousUpdateLadderPosition | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


