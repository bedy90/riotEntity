import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const PositionSchema_v5 = z.object({
    x: z.number().int(),
    y: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IPositionDTO_v5>;
