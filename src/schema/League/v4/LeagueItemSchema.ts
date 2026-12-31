import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MiniSeriesSchema_v4 } from './MiniSeriesSchema.js';
import { PuuidSchema } from '../../Common/Fields/PuuidSchema.js';

export const LeagueItemSchema_v4 = z.object({
  freshBlood: z.boolean(),
  wins: z.number().int().min(0),
  miniSeries: MiniSeriesSchema_v4.optional(),
  inactive: z.boolean(),
  veteran: z.boolean(),
  hotStreak: z.boolean(),
  rank: z.string(),
  leaguePoints: z.number().int().min(0),
  losses: z.number().int().min(0),
  puuid: PuuidSchema,

}).strict() satisfies z.ZodType<Interfaces.ILeagueItemDTO_v4>;
