# lol-challenges-v1

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/lol-challenges-v1
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /lol/challenges/v1/challenges/config
List of all basic challenge configuration information (includes all translations for names and descriptions)

**Return:** List[ChallengeConfigInfoDto]

**DTO ChallengeConfigInfoDto:**

| Name | Type | Description |
|---|---|---|
| id | long |  |
| localizedNames | Map[ String, Map[String , string] ] |  |
| state | State |  |
| tracking | Tracking |  |
| startTimestamp | long |  |
| endTimestamp | long |  |
| leaderboard | boolean |  |
| thresholds | Map[String, double] |  |

**DTO State:**

| Name | Type | Description |
|---|---|---|

**DTO Tracking:**

| Name | Type | Description |
|---|---|---|

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/challenges/v1/challenges/percentiles
Map of level to percentile of players who have achieved it - keys: ChallengeId -> Season -> Level -> percentile of players who achieved it

**Return:** Map[Long, Map[Integer, Map[Level, Double]]]

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/challenges/v1/challenges/{challengeId}/config
Get challenge configuration (REST)

**Return:** ChallengeConfigInfoDto

**Path Parameters:**
- `challengeId`: long (required) 

**DTO ChallengeConfigInfoDto:**

| Name | Type | Description |
|---|---|---|
| id | long |  |
| localizedNames | Map[ String, Map[String , string] ] |  |
| state | State |  |
| tracking | Tracking |  |
| startTimestamp | long |  |
| endTimestamp | long |  |
| leaderboard | boolean |  |
| thresholds | Map[String, double] |  |

**DTO State:**

| Name | Type | Description |
|---|---|---|

**DTO Tracking:**

| Name | Type | Description |
|---|---|---|

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/challenges/v1/challenges/{challengeId}/leaderboards/by-level/{level}
Return top players for each level. Level must be MASTER, GRANDMASTER or CHALLENGER.

**Return:** List[ApexPlayerInfoDto]

**Path Parameters:**
- `level`: string (required) 
- `challengeId`: long (required) 

**Query Parameters:**
- `limit`: int (required) 

**DTO ApexPlayerInfoDto:**

| Name | Type | Description |
|---|---|---|
| puuid | string |  |
| value | double |  |
| position | int |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/challenges/v1/challenges/{challengeId}/percentiles
Map of level to percentile of players who have achieved it

**Return:** Map[Level, double]

**Path Parameters:**
- `challengeId`: long (required) 

**DTO Level:**

| Name | Type | Description |
|---|---|---|

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/challenges/v1/player-data/{puuid}
Returns player information with list of all progressed challenges (REST)

**Return:** PlayerInfoDto

**Path Parameters:**
- `puuid`: string (required) 

**DTO PlayerInfoDto:**

| Name | Type | Description |
|---|---|---|
| challenges | List[ ChallengeInfoDto ] |  |
| preferences | PlayerClientPreferencesDto |  |
| totalPoints | ChallengePointDto |  |
| categoryPoints | Map[String, ChallengePointDto ] |  |

**DTO ChallengeInfoDto:**

| Name | Type | Description |
|---|---|---|
| percentile | double |  |
| playersInLevel | int |  |
| achievedTime | long |  |
| value | double |  |
| challengeId | long |  |
| level | string | (Legal values: NONE, IRON, BRONZE, SILVER, GOLD, PLATINUM, DIAMOND, MASTER, GRANDMASTER, CHALLENGER, HIGHEST_NOT_LEADERBOARD_ONLY, HIGHEST, LOWEST) |
| position | int |  |

**DTO PlayerClientPreferencesDto:**

| Name | Type | Description |
|---|---|---|
| bannerAccent | string |  |
| title | string |  |
| challengeIds | List[string] |  |
| crestBorder | string |  |
| prestigeCrestBorderLevel | int |  |

**DTO ChallengePointDto:**

| Name | Type | Description |
|---|---|---|
| level | string |  |
| current | long |  |
| max | long |  |
| precentile | long |  |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


