import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { TournamentPhaseSchema_v1 } from './TournamentPhaseSchema.js';

export const TournamentSchema_v1 = z.object({
    id: z.number().int(),
    themeId: z.number().int(),
    nameKey: z.string(),
    nameKeySecondary: z.string(),
    schedule: z.array(TournamentPhaseSchema_v1),
}).strict() satisfies z.ZodType<Interfaces.IClash_TournamentDTO_v1>;
