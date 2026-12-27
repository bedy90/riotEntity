import { z } from 'zod';
import { Interfaces } from '../../index.js';

export const ParticipantSchema_Global = z.object({
    spell2Id: z.bigint(),
    profileIconId: z.bigint(),
    summonerId: z.string(),
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    championId: z.bigint(),
    teamId: z.bigint(),
    spell1Id: z.bigint(),
}).strict() satisfies z.ZodType<Interfaces.Common.IParticipant_Global>;
