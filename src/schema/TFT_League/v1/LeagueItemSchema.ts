import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MiniSeriesSchema_v1 } from './MiniSeriesSchema.js';

export const LeagueItemSchema_v1 = z.object({
    freshBlood: z.boolean(),
    wins: z.number().int().min(0),
    miniSeries: MiniSeriesSchema_v1,
    inactive: z.boolean(),
    veteran: z.boolean(),
    hotStreak: z.boolean(),
    rank: z.string(),
    leaguePoints: z.number().int().min(0),
    losses: z.number().int().min(0),
    summonerId: z.string(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_LeagueItemDTO_v1>;
