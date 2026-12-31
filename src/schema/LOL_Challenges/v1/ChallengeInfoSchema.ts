import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ChallengeInfoSchema_v1 = z.object({
    percentile: z.number(),
    playersInLevel: z.number().int(),
    achievedTime: z.number(),
    value: z.number(),
    challengeId: z.number(),
    level: z.string(),
    position: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ILOL_ChallengeInfoDTO_v1>;
