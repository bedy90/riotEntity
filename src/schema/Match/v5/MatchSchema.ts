import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MetadataSchema_v5 } from './MetadataSchema.js';
import { InfoSchema_v5 } from './InfoSchema.js';

export const MatchSchema_v5 = z.object({
    metadata: MetadataSchema_v5,
    info: InfoSchema_v5,
}).strict() satisfies z.ZodType<Interfaces.IMatchDTO_v5>;
