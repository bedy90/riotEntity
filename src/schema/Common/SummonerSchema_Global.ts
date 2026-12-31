import { z } from 'zod';
import { Interfaces } from '../../index.js';
import { PuuidSchema } from './Fields/PuuidSchema.js';

export const SummonerSchema_Global = z.object({
    profileIconId: z.number().int().min(0),
    revisionDate: z.bigint().min(BigInt(0)).optional(),
    puuid: PuuidSchema,
    summonerLevel: z.bigint().min(BigInt(1)),
}).strict() satisfies z.ZodType<Interfaces.Common.ISummonerDTO_Global>;
