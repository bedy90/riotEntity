import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { EventsTimeLineSchema_v5 } from './EventsTimeLineSchema.js';
import { ParticipantFramesSchema_v5 } from './ParticipantFramesSchema.js';

export const FramesTimeLineSchema_v5 = z.object({
    events: z.array(EventsTimeLineSchema_v5),
    participantFrames: ParticipantFramesSchema_v5,
    timestamp: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IFramesTimeLineDTO_v5>;
