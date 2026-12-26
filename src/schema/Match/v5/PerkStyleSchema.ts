import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PerkStyleSelectionSchema_v5 } from './PerkStyleSelectionSchema.js';

export const PerkStyleSchema_v5 = z.object({
    description: z.string(),
    selections: z.array(PerkStyleSelectionSchema_v5),
    style: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IPerkStyleDTO_v5>;
