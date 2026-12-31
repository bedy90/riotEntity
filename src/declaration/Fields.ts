/**
 * Player Universal Unique Identifier (encrypted).
 *
 * @minLength 78
 * @maxLength 78
 */
export type Puuid = string;

/**
 * Riot ID game name (the part before the `#tagLine` separator). Do not use the # symbol.
 *
 * @minLength 3
 * @maxLength 16
 * @remarks taille non documentée officiellement par l'API, mais confirmée empiriquement (vérifié 2026-12-21)
 */
export type GameName = string;

/**
 * Riot ID tag line (the part after the `#` separator). Any Unicode letter is supported.
 *
 * @minLength 3
 * @maxLength 5
 * @remarks taille non documentée officiellement par l'API, mais confirmée empiriquement (vérifié 2026-12-21)
 */
export type TagLine = string;
