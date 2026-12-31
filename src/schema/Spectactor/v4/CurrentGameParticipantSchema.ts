import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { GameCustomizationObjectSchema_v4 } from './GameCustomizationObjectSchema.js';
import { PerksSchema_v4 } from './PerksSchema.js';

/**
 * @remarks Pas un alias de CurrentGameParticipantSchema_Global : ICurrentGameParticipant_v4
 * ajoute son propre champ (`bot`) en plus de ceux hérités de Common.ICurrentGameParticipant_Global.
 */
export const CurrentGameParticipantSchema_v4 = z.object({
    championId: z.bigint(),
    perks: PerksSchema_v4,
    profileIconId: z.bigint(),
    teamId: z.bigint(),
    summonerId: z.string().optional(),
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    spell1Id: z.bigint(),
    spell2Id: z.bigint(),
    gameCustomizationObjects: z.array(GameCustomizationObjectSchema_v4),
    bot: z.boolean(),
}).strict() satisfies z.ZodType<Interfaces.ICurrentGameParticipant_v4>;
