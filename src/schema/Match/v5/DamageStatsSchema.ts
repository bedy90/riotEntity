import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const DamageStatsSchema_v5 = z.object({
    magicDamageDone: z.number().int(),
    magicDamageDoneToChampions: z.number().int(),
    magicDamageTaken: z.number().int(),
    physicalDamageDone: z.number().int(),
    physicalDamageDoneToChampions: z.number().int(),
    physicalDamageTaken: z.number().int(),
    totalDamageDone: z.number().int(),
    totalDamageDoneToChampions: z.number().int(),
    totalDamageTaken: z.number().int(),
    trueDamageDone: z.number().int(),
    trueDamageDoneToChampions: z.number().int(),
    trueDamageTaken: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IDamageStatsDTO_v5>;
