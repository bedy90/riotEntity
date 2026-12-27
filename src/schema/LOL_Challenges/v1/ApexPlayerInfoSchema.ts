import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ApexPlayerInfoSchema_v1 = z.object({
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    value: z.number(),
    position: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ILOL_ApexPlayerInfoDTO_v1>;
