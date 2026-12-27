import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MetadataSchema_v1 } from './MetadataSchema.js';
import { InfoSchema_v1 } from './InfoSchema.js';

export const MatchSchema_v1 = z.object({
    metadata: MetadataSchema_v1,
    info: InfoSchema_v1,
}).strict() satisfies z.ZodType<Interfaces.ITFT_MatchDTO_v1>;
