import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MiniSeriesSchema_v4 } from './MiniSeriesSchema.js';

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
  puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
          .length(78, { message: 'puuid : Must be 78 characters long' })
          .nonempty({ message: 'puuid is required' }),

}).strict() satisfies z.ZodType<Interfaces.ILeagueItemDTO_v4>;
