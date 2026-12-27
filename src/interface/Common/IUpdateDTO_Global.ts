import { IContentDTO_Global } from './IContentDTO_Global.js';
import { Declarations } from '../../index.js';

/**
 * Interface IUpdateDTO_Global
 *
 * @namespace Global
 * @version v1
 * @name IUpdateDTO_Global
 * @strict
 */
export interface IUpdateDTO_Global {
    id: number;

    author: string;

    publish: boolean;

    /**
     * (Legal values: riotclient; riotstatus; game)
     * @remarks `Declarations.PublishLocations` (enum centralisé, réutilisable) ; `| string` reste
     * permissif si Riot ajoute une valeur non listée. Le schéma utilise `z.enum()` —
     * `ts-to-zod` ne peut pas valider ce champ (limitation de l'outil sur les types importés d'un
     * autre fichier, voir `ts-to-zod.config.cjs`, entrée `Update_GlobalSchema`,
     * `skipValidation: true`).
     */
    publish_locations: (Declarations.PublishLocations | string)[];

    translations: IContentDTO_Global[];

    created_at: string;

    updated_at: string
}
