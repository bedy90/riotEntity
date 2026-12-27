import { z } from 'zod';
import { Interfaces } from '../../index.js';

export const GameCustomizationObjectSchema_Global = z.object({
    category: z.string(),
    content: z.string(),
}).strict() satisfies z.ZodType<Interfaces.Common.IGameCustomizationObject_Global>;
