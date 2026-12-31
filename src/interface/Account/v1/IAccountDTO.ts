import { Declarations } from '../../../index.js';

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
     * Player Universal Unique Identifier.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `AccountSchema`, `skipValidation: true`).
     */
    puuid: Declarations.Puuid;

    /**
     * This field may be excluded from the response if the account doesn't have a gameName.
     * Do not use the # symbol. This is the separator between Game Name and Tagline.
     * @remarks `Declarations.GameName`, voir `puuid` ci-dessus pour la raison.
     */
    gameName?: Declarations.GameName;

    /**
     * This field may be excluded from the response if the account doesn't have a tagLine.
     * [Any Unicode letter is supported]
     * @remarks `Declarations.TagLine`, voir `puuid` ci-dessus pour la raison.
     */
    tagLine?: Declarations.TagLine;
}
