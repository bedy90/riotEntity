import { z } from 'zod';
import { Interfaces, Declarations } from '../../../index.js';

export const TraitSchema_v1 = z.object({
    name: z.string(),
    num_units: z.number().int(),
    /**
     * `z.enum()` + `| number` : reproduit `Declarations.TraitStyle | number`. `ts-to-zod` ne
     * peut pas valider ce champ (limitation de l'outil sur les types importés d'un autre fichier —
     * voir `ts-to-zod.config.cjs`, entrée `TraitSchema`, `skipValidation: true`), mais
     * `tsc --strict` confirme que cette combinaison satisfait bien le type de l'interface.
     */
    style: z.union([z.enum(Declarations.TraitStyle), z.number().int()]),
    tier_current: z.number().int(),
    tier_total: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_TraitDTO_v1>;
