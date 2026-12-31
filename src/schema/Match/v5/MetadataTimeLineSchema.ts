import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const MetadataTimeLineSchema_v5 = z.object({
    dataVersion: z.string(),
    matchId: z.string(),
    participants: z.array(z.string()),
}).strict() satisfies z.ZodType<Interfaces.IMetadataTimeLineDTO_v5>;
