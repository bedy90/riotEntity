import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ActiveShardSchema_v1 = z.object({
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    game: z.string({ error: (issue) => issue.input === undefined ? 'game is required' : 'not a string' })
        .nonempty({ message: 'game is required' }),
    activeShard: z.string({ error: (issue) => issue.input === undefined ? 'activeShard is required' : 'not a string' })
        .nonempty({ message: 'activeShard is required' }),
})
    // .strict() : All property is mandatory
    // satisfies : validate interface type
    .strict() satisfies z.ZodType<Interfaces.IActiveShardDTO>;
