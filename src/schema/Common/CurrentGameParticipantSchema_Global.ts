import { z } from 'zod';
import { Interfaces } from '../../index.js';
import { GameCustomizationObjectSchema_Global } from './GameCustomizationObjectSchema_Global.js';
import { PerksSchema_Global } from './PerksSchema_Global.js';

export const CurrentGameParticipantSchema_Global = z.object({
    championId: z.bigint(),
    perks: PerksSchema_Global,
    profileIconId: z.bigint(),
    teamId: z.bigint(),
    summonerId: z.string(),
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    spell1Id: z.bigint(),
    spell2Id: z.bigint(),
    gameCustomizationObjects: z.array(GameCustomizationObjectSchema_Global),
}).strict() satisfies z.ZodType<Interfaces.Common.ICurrentGameParticipant_Global>;
