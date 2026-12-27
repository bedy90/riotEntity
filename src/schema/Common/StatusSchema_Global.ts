import { z } from 'zod';
import { Interfaces, Declarations } from '../../index.js';
import { ContentSchema_Global } from './ContentSchema_Global.js';
import { UpdateSchema_Global } from './UpdateSchema_Global.js';

export const StatusSchema_Global = z.object({
    id: z.number().int(),
    /**
     * `z.enum()` + `| string` : reproduit `Declarations.MaintenanceStatus | string` /
     * `Declarations.IncidentSeverity | string` / `(Declarations.Platforms | string)[]`. `ts-to-zod`
     * ne peut pas valider ces champs (limitation de l'outil sur les types importés d'un autre
     * fichier — voir `ts-to-zod.config.cjs`, entrée `Status_GlobalSchema`, `skipValidation: true`),
     * mais `tsc --strict` confirme que cette combinaison satisfait bien le type de l'interface.
     */
    maintenance_status: z.union([z.enum(Declarations.MaintenanceStatus), z.string()]),
    incident_severity: z.union([z.enum(Declarations.IncidentSeverity), z.string()]),
    titles: z.array(ContentSchema_Global),
    updates: z.array(UpdateSchema_Global),
    created_at: z.string(),
    archive_at: z.string(),
    updated_at: z.string(),
    platforms: z.array(z.union([z.enum(Declarations.Platforms), z.string()])),
}).strict() satisfies z.ZodType<Interfaces.Common.IStatusDTO_Global>;
