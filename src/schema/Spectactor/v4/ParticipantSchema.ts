import { z } from 'zod';
import { Interfaces } from '../../../index.js';

/**
 * @remarks Pas un alias de ParticipantSchema_Global : IParticipant_v4 ajoute son propre
 * champ (`bot`) en plus de ceux hérités de Common.IParticipant_Global.
 */
export const ParticipantSchema_v4 = z.object({
    spell2Id: z.bigint(),
    profileIconId: z.bigint(),
    summonerId: z.string(),
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    championId: z.bigint(),
    teamId: z.bigint(),
    spell1Id: z.bigint(),
    bot: z.boolean(),
}).strict() satisfies z.ZodType<Interfaces.IParticipant_v4>;
