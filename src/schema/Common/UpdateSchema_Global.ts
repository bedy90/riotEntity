import { z } from 'zod';
import { Interfaces, Declarations } from '../../index.js';
import { ContentSchema_Global } from './ContentSchema_Global.js';

export const UpdateSchema_Global = z.object({
    id: z.number().int(),
    author: z.string(),
    publish: z.boolean(),
    /**
     * `z.enum()` + `| string` : reproduit `(Declarations.PublishLocations | string)[]`.
     * `ts-to-zod` ne peut pas valider ce champ (limitation de l'outil sur les types importés d'un
     * autre fichier — voir `ts-to-zod.config.cjs`, entrée `Update_GlobalSchema`,
     * `skipValidation: true`), mais `tsc --strict` confirme que cette combinaison satisfait bien
     * le type de l'interface.
     */
    publish_locations: z.array(z.union([z.enum(Declarations.PublishLocations), z.string()])),
    translations: z.array(ContentSchema_Global),
    created_at: z.string(),
    updated_at: z.string(),
}).strict() satisfies z.ZodType<Interfaces.Common.IUpdateDTO_Global>;
