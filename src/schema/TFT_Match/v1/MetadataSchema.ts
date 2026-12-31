import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const MetadataSchema_v1 = z.object({
    data_version: z.string(),
    match_id: z.string(),
    participants: z.array(z.string()),
}).strict() satisfies z.ZodType<Interfaces.ITFT_MetadataDTO_v1>;
