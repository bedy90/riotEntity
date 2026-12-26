import { z } from 'zod';
import { Interfaces, Declarations } from '../../../index.js';

export const ChallengeConfigInfoSchema_v1 = z.object({
    id: z.number().int(),
    localizedNames: z.record(z.string(), z.record(z.string(), z.string())),
    /**
     * `z.enum()` + `| number` : reproduit `Declarations.State | number`. `ts-to-zod` ne peut
     * pas valider ce champ (limitation de l'outil sur les types importés d'un autre fichier — voir
     * `ts-to-zod.config.cjs`, entrée `ChallengeConfigInfoSchema`, `skipValidation: true`), mais
     * `tsc --strict` confirme que cette combinaison satisfait bien le type de l'interface.
     */
    state: z.union([z.enum(Declarations.State), z.number().int()]),
    tracking: z.union([z.enum(Declarations.Tracking), z.number().int()]),
    startTimestamp: z.number(),
    endTimestamp: z.number(),
    leaderboard: z.boolean(),
    thresholds: z.record(z.string(), z.number()),
}).strict() satisfies z.ZodType<Interfaces.ILOL_ChallengeConfigInfoDTO_v1>;
