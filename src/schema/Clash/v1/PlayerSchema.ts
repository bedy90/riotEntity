import { z } from 'zod';
import { Interfaces, Declarations } from '../../../index.js';

export const PlayerSchema_v1 = z.object({
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    teamId: z.string().optional(),
    /**
     * `z.enum()` + `| string` : reproduit `Declarations.ClashPosition | string`. `ts-to-zod`
     * ne peut pas valider ces deux champs (limitation de l'outil sur les types importés d'un autre
     * fichier — voir `ts-to-zod.config.cjs`, entrée `PlayerSchema`, `skipValidation: true`), mais
     * `tsc --strict` confirme que cette combinaison satisfait bien le type de l'interface.
     */
    position: z.union([z.enum(Declarations.ClashPosition), z.string()]),
    role: z.union([z.enum(Declarations.ClashRole), z.string()]),
}).strict() satisfies z.ZodType<Interfaces.IClash_PlayerDTO_v1>;
