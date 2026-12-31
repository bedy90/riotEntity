# champion-mastery-v4

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/champion-mastery-v4
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}
Get all champion mastery entries sorted by number of champion points descending.

**Return:** List[ChampionMasteryDto]

**Path Parameters:**
- `encryptedPUUID`: string (required) 

**DTO ChampionMasteryDto:**

| Name | Type | Description |
|---|---|---|
| puuid | string | Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted) |
| championPointsUntilNextLevel | long | Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion. |
| chestGranted | boolean | Is chest granted for this champion or not in current season. |
| championId | long | Champion ID for this entry. |
| lastPlayTime | long | Last time this champion was played by this player - in Unix milliseconds time format. |
| championLevel | int | Champion level for specified player and champion combination. |
| championPoints | int | Total number of champion points for this player and champion combination - they are used to determine championLevel. |
| championPointsSinceLastLevel | long | Number of points earned since current level has been achieved. |
| markRequiredForNextLevel | int |  |
| championSeasonMilestone | int |  |
| nextSeasonMilestone | NextSeasonMilestonesDto |  |
| tokensEarned | int | The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0. |
| milestoneGrades | List[string] |  |

**DTO NextSeasonMilestonesDto:**

| Name | Type | Description |
|---|---|---|
| requireGradeCounts | object |  |
| rewardMarks | int | Reward marks. |
| bonus | boolean | Bonus. |
| rewardConfig | RewardConfigDto | Reward configuration. |

**DTO RewardConfigDto:**

| Name | Type | Description |
|---|---|---|
| rewardValue | string | Reward value |
| rewardType | string | Reward type |
| maximumReward | int | Maximun reward |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/by-champion/{championId}
Get a champion mastery by puuid and champion ID.

**Return:** ChampionMasteryDto

**Path Parameters:**
- `encryptedPUUID`: string (required) 
- `championId`: integer (required) Champion ID to retrieve Champion Mastery.

**DTO ChampionMasteryDto:**

| Name | Type | Description |
|---|---|---|
| puuid | string | Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted) |
| championPointsUntilNextLevel | long | Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion. |
| chestGranted | boolean | Is chest granted for this champion or not in current season. |
| championId | long | Champion ID for this entry. |
| lastPlayTime | long | Last time this champion was played by this player - in Unix milliseconds time format. |
| championLevel | int | Champion level for specified player and champion combination. |
| championPoints | int | Total number of champion points for this player and champion combination - they are used to determine championLevel. |
| championPointsSinceLastLevel | long | Number of points earned since current level has been achieved. |
| markRequiredForNextLevel | int |  |
| championSeasonMilestone | int |  |
| nextSeasonMilestone | NextSeasonMilestonesDto |  |
| tokensEarned | int | The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0. |
| milestoneGrades | List[string] |  |

**DTO NextSeasonMilestonesDto:**

| Name | Type | Description |
|---|---|---|
| requireGradeCounts | object |  |
| rewardMarks | int | Reward marks. |
| bonus | boolean | Bonus. |
| rewardConfig | RewardConfigDto | Reward configuration. |

**DTO RewardConfigDto:**

| Name | Type | Description |
|---|---|---|
| rewardValue | string | Reward value |
| rewardType | string | Reward type |
| maximumReward | int | Maximun reward |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/champion-mastery/v4/champion-masteries/by-puuid/{encryptedPUUID}/top
Get specified number of top champion mastery entries sorted by number of champion points descending.

**Return:** List[ChampionMasteryDto]

**Path Parameters:**
- `encryptedPUUID`: string (required) 

**Query Parameters:**
- `count`: int (required) Number of entries to retrieve, defaults to 3.

**DTO ChampionMasteryDto:**

| Name | Type | Description |
|---|---|---|
| puuid | string | Player Universal Unique Identifier. Exact length of 78 characters. (Encrypted) |
| championPointsUntilNextLevel | long | Number of points needed to achieve next level. Zero if player reached maximum champion level for this champion. |
| chestGranted | boolean | Is chest granted for this champion or not in current season. |
| championId | long | Champion ID for this entry. |
| lastPlayTime | long | Last time this champion was played by this player - in Unix milliseconds time format. |
| championLevel | int | Champion level for specified player and champion combination. |
| championPoints | int | Total number of champion points for this player and champion combination - they are used to determine championLevel. |
| championPointsSinceLastLevel | long | Number of points earned since current level has been achieved. |
| markRequiredForNextLevel | int |  |
| championSeasonMilestone | int |  |
| nextSeasonMilestone | NextSeasonMilestonesDto |  |
| tokensEarned | int | The token earned for this champion at the current championLevel. When the championLevel is advanced the tokensEarned resets to 0. |
| milestoneGrades | List[string] |  |

**DTO NextSeasonMilestonesDto:**

| Name | Type | Description |
|---|---|---|
| requireGradeCounts | object |  |
| rewardMarks | int | Reward marks. |
| bonus | boolean | Bonus. |
| rewardConfig | RewardConfigDto | Reward configuration. |

**DTO RewardConfigDto:**

| Name | Type | Description |
|---|---|---|
| rewardValue | string | Reward value |
| rewardType | string | Reward type |
| maximumReward | int | Maximun reward |

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/champion-mastery/v4/scores/by-puuid/{encryptedPUUID}
Get a player's total champion mastery score, which is the sum of individual champion mastery levels.

**Return:** int

**Path Parameters:**
- `encryptedPUUID`: string (required) 

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


