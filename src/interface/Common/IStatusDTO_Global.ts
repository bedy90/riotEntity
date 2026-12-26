import { IContentDTO_Global } from './IContentDTO_Global.js';
import { IUpdateDTO_Global } from './IUpdateDTO_Global.js';
import { Declarations } from '../../index.js';

/**
 * Interface IStatusDTO_Global
 *
 * @namespace Global
 * @version v1
 * @name IStatusDTO_Global
 * @strict
 */
export interface IStatusDTO_Global {
    id: number;

    /**
     * (Legal values: scheduled; in_progress; complete)
     * @remarks `Declarations.MaintenanceStatus` (enum centralisé, réutilisable) ; `| string` reste
     * permissif si Riot ajoute une valeur non listée. Le schéma utilise `z.enum()` —
     * `ts-to-zod` ne peut pas valider ce champ (limitation de l'outil sur les types importés d'un
     * autre fichier, voir `ts-to-zod.config.cjs`, entrée `Status_GlobalSchema`,
     * `skipValidation: true`).
     */
    maintenance_status: Declarations.MaintenanceStatus | string;

    /**
     * (Legal values: info; warning; critical)
     * @remarks `Declarations.IncidentSeverity`, voir `maintenance_status` ci-dessus pour la raison.
     */
    incident_severity: Declarations.IncidentSeverity | string;

    titles: IContentDTO_Global[];

    updates: IUpdateDTO_Global[];

    created_at: string;

    archive_at: string;

    updated_at: string;

    /**
     * (Legal values: windows; macos; android; ios; ps4; xbone; switch)
     * @remarks `Declarations.Platforms`, voir `maintenance_status` plus haut pour la raison.
     */
    platforms: (Declarations.Platforms | string)[];
}