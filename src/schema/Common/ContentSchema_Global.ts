import { z } from 'zod';
import { Interfaces } from '../../index.js';

export const ContentSchema_Global = z.object({
    local: z.string(),
    content: z.string(),
}).strict() satisfies z.ZodType<Interfaces.Common.IContentDTO_Global>;
