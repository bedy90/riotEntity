import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { NextSeasonMilestones_Schema_v4 } from './NextSeasonMilestonesSchema.js';
import { PuuidSchema } from '../../Common/Fields/PuuidSchema.js';

export const ChampionMasterySchema_v4 = z.object({
  puuid: PuuidSchema,
  championPointsUntilNextLevel: z.bigint(),
  chestGranted: z.boolean(),
  championId: z.bigint(),
  lastPlayTime: z.bigint(),
  championLevel: z.number().int(),
  championPoints: z.number().int(),
  championPointsSinceLastLevel: z.bigint(),
  markRequiredForNextLevel: z.number().int(),
  championSeasonMilestone: z.number().int(),
  nextSeasonMilestone: NextSeasonMilestones_Schema_v4.optional(),
  tokensEarned: z.number().int(),
  milestoneGrades: z.array(z.string()),
})
.strict() satisfies z.ZodType<Interfaces.IChampionMasteryDTO_v4>;

