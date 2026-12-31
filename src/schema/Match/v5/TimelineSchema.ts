import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MetadataTimeLineSchema_v5 } from './MetadataTimeLineSchema.js';
import { InfoTimeLineSchema_v5 } from './InfoTimeLineSchema.js';

export const TimelineSchema_v5 = z.object({
    metadata: MetadataTimeLineSchema_v5,
    info: InfoTimeLineSchema_v5,
}).strict() satisfies z.ZodType<Interfaces.ITimelineDTO_v5>;
