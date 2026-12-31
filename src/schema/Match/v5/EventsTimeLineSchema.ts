import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const EventsTimeLineSchema_v5 = z.object({
    timestamp: z.bigint(),
    realTimestamp: z.bigint(),
    type: z.string(),
}).strict() satisfies z.ZodType<Interfaces.IEventsTimeLineDTO_v5>;
