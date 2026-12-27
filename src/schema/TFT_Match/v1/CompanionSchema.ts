import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const CompanionSchema_v1 = z.object({
    content_ID: z.string(),
    item_ID: z.number().int(),
    skin_ID: z.number().int(),
    species: z.string(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_CompanionDTO_v1>;
