import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const PlayerClientPreferencesSchema_v1 = z.object({
    bannerAccent: z.string(),
    title: z.string(),
    challengeIds: z.array(z.string()),
    crestBorder: z.string(),
    prestigeCrestBorderLevel: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ILOL_PlayerClientPreferencesDTO_v1>;
