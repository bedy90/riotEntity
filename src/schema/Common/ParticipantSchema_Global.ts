import { z } from 'zod';
import { Interfaces } from '../../index.js';
import { PuuidSchema } from './Fields/PuuidSchema.js';

export const ParticipantSchema_Global = z.object({
    spell2Id: z.bigint(),
    profileIconId: z.bigint(),
    summonerId: z.string(),
    puuid: PuuidSchema,
    championId: z.bigint(),
    teamId: z.bigint(),
    spell1Id: z.bigint(),
}).strict() satisfies z.ZodType<Interfaces.Common.IParticipant_Global>;
