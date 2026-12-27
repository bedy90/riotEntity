import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const MetadataSchema_v5 = z.object({
    dataVersion: z.string(),
    matchId: z.string(),
    participants: z.array(z.string()),
}).strict() satisfies z.ZodType<Interfaces.IMetadataDTO_v5>;
