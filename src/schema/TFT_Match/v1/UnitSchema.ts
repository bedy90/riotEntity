import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const UnitSchema_v1 = z.object({
    items: z.array(z.number().int()),
    character_id: z.string(),
    itemNames: z.array(z.string()),
    chosen: z.string().optional(),
    name: z.string(),
    rarity: z.number().int(),
    tier: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_UnitDTO_v1>;
