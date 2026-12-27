import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const AccountRegionSchema_v1 = z.object({
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    gameName: z.string({ error: (issue) => issue.input === undefined ? 'gameName is required' : 'not a string' })
        .nonempty({ message: 'gameName is required' }),
    region: z.string({ error: (issue) => issue.input === undefined ? 'region is required' : 'not a string' })
        .nonempty({ message: 'region is required' }),
})
    // .strict() : All property is mandatory
    // satisfies : validate interface type
    .strict() satisfies z.ZodType<Interfaces.IAccountRegionDTO>;
