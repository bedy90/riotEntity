# tft-summoner-v1

> Snapshot genere le 2026-12-30 depuis https://developer.riotgames.com/api-details/tft-summoner-v1
> Point-in-time : la doc Riot peut changer sans preavis, regenerer via ce script pour verifier l'etat actuel.

## GET /tft/summoner/v1/summoners/by-puuid/{encryptedPUUID}
Get a summoner by PUUID.

**Return:** SummonerDTO

**Path Parameters:**
- `encryptedPUUID`: string (required) Summoner ID

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---

## GET /tft/summoner/v1/summoners/me
Get a summoner by access token.

**Return:** SummonerDTO

**Erreurs:** 400=Bad request, 401=Unauthorized, 403=Forbidden, 404=Data not found, 405=Method not allowed, 415=Unsupported media type, 429=Rate limit exceeded, 500=Internal server error, 502=Bad gateway, 503=Service unavailable, 504=Gateway timeout

---


