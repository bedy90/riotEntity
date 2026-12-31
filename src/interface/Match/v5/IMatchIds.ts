/**
 * Interface IMatchIds
 *
 * GET /lol/match/v5/matches/by-puuid/{puuid}/ids
 *
 * @namespace Match
 * @version v5
 * @name IMatchIds
 * @strict
 * @remarks Riot renvoie directement un `List[string]` (un tableau JSON brut), jamais un objet
 * enveloppant une propriété `matchIds` — corrigé depuis l'ancien typage `{ matchIds: string[] }`,
 * qui ne correspondait pas à la réponse réelle de l'API (voir la doc officielle,
 * `documentation/riot-api-snapshots/match-v5_*.md`, section `GET .../ids`, `Return: List[string]`).
 */
export type IMatchIds_v5 = string[];
