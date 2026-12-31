import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ParticipantTimeLineSchema_v5 = z.object({
    participantId: z.number().int(),
    puuid: z.string(),
}).strict() satisfies z.ZodType<Interfaces.IParticipantTimeLineDTO_v5>;
