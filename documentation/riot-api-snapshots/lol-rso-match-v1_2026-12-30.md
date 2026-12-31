# lol-rso-match-v1

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/lol-rso-match-v1
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /lol/rso-match/v1/matches/ids
Get a list of match ids by player access token - Includes custom matches

**Return:** List[string]

**Query Parameters:**
- `count`: int (required) Defaults to 20. Valid values: 0 to 100. Number of match ids to return.
- `start`: int (required) Defaults to 0. Start index.
- `type`: string (required) Filter the list of match ids by the type of match. This filter is mutually inclusive of the queue filter meaning any match ids returned must match both the queue and type filters.
- `queue`: int (required) Filter the list of match ids by a specific queue id. This filter is mutually inclusive of the type filter meaning any match ids returned must match both the queue and type filters.
- `endTime`: long (required) Epoch timestamp in seconds.
- `startTime`: long (required) Epoch timestamp in seconds. The matchlist started storing timestamps on June 16th, 2021. Any matches played before June 16th, 2021 won't be included in the results if the startTime filter is set.

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/rso-match/v1/matches/{matchId}
Get a match by match id

**Return:** MatchDto

**Path Parameters:**
- `matchId`: string (required) 

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /lol/rso-match/v1/matches/{matchId}/timeline
Get a match timeline by match id

**Return:** TimelineDto

**Path Parameters:**
- `matchId`: String (required) 

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


