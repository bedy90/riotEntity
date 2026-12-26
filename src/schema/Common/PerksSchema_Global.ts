import { z } from 'zod';
import { Interfaces } from '../../index.js';

export const PerksSchema_Global = z.object({
    perkIds: z.array(z.bigint()),
    perkStyle: z.bigint(),
    perkSubStyle: z.bigint(),
}).strict() satisfies z.ZodType<Interfaces.Common.IPerks_Global>;
