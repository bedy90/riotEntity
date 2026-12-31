import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ChampionStatsSchema_v5 } from './ChampionStatsSchema.js';
import { DamageStatsSchema_v5 } from './DamageStatsSchema.js';
import { PositionSchema_v5 } from './PositionSchema.js';

export const ParticipantFrameSchema_v5 = z.object({
    championStats: ChampionStatsSchema_v5,
    currentGold: z.number().int(),
    damageStats: DamageStatsSchema_v5,
    goldPerSecond: z.number().int(),
    jungleMinionsKilled: z.number().int(),
    level: z.number().int(),
    minionsKilled: z.number().int(),
    participantId: z.number().int(),
    position: PositionSchema_v5,
    timeEnemySpentControlled: z.number().int(),
    totalGold: z.number().int(),
    xp: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IParticipantFrameDTO_v5>;
