import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const MissionsSchema_v5 = z.object({
    playerScore0: z.number().int(),
    playerScore1: z.number().int(),
    playerScore2: z.number().int(),
    playerScore3: z.number().int(),
    playerScore4: z.number().int(),
    playerScore5: z.number().int(),
    playerScore6: z.number().int(),
    playerScore7: z.number().int(),
    playerScore8: z.number().int(),
    playerScore9: z.number().int(),
    playerScore10: z.number().int(),
    playerScore11: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IMissionsDTO_v5>;
