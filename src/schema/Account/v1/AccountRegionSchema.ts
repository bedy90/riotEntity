import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PuuidSchema } from '../../Common/Fields/PuuidSchema.js';

export const AccountRegionSchema_v1 = z.object({
    puuid: PuuidSchema,
    gameName: z.string({ error: (issue) => issue.input === undefined ? 'gameName is required' : 'not a string' })
        .nonempty({ message: 'gameName is required' }),
    region: z.string({ error: (issue) => issue.input === undefined ? 'region is required' : 'not a string' })
        .nonempty({ message: 'region is required' }),
})
    // .strict() : All property is mandatory
    // satisfies : validate interface type
    .strict() satisfies z.ZodType<Interfaces.IAccountRegionDTO>;
