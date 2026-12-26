import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const PerkStyleSelectionSchema_v5 = z.object({
    perk: z.number().int(),
    var1: z.number().int(),
    var2: z.number().int(),
    var3: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IPerkStyleSelectionDTO_v5>;
