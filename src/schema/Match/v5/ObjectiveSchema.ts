import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ObjectiveSchema_v5 = z.object({
    first: z.boolean(),
    kills: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IObjectiveDTO_v5>;
