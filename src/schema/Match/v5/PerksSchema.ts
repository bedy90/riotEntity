import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PerkStatsSchema_v5 } from './PerkStatsSchema.js';
import { PerkStyleSchema_v5 } from './PerkStyleSchema.js';

export const PerksSchema_v5 = z.object({
    statPerks: PerkStatsSchema_v5,
    styles: z.array(PerkStyleSchema_v5),
}).strict() satisfies z.ZodType<Interfaces.IPerksDTO_v5>;
