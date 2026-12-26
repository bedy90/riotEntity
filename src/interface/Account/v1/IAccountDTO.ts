/**
 * Interface IAccountDTO
 *
 * @namespace Account
 * @version v1
 * @name IAccountDTO
 * @strict
 */
export interface IAccountDTO_v1 {
    /**
     * Player Universal Unique Identifier
     * @minLength 78
     * @maxLength 78
     */
    puuid: string;

    /**
     * This field may be excluded from the response if the account doesn't have a gameName.
     * Do not use the # symbol. This is the separator between Game Name and Tagline.
     * @minLength 3
     * @maxLength 16
     * @remarks taille non documentée officiellement par l'API, mais confirmée empiriquement (vérifié 2026-12-21)
     */
    gameName?: string;

    /**
     * This field may be excluded from the response if the account doesn't have a tagLine.
     * [Any Unicode letter is supported]
     * @minLength 3
     * @maxLength 5
     * @remarks taille non documentée officiellement par l'API, mais confirmée empiriquement (vérifié 2026-12-21)
     */
    tagLine?: string;
}
