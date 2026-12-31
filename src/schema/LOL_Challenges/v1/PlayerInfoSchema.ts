import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ChallengeInfoSchema_v1 } from './ChallengeInfoSchema.js';
import { ChallengePointSchema_v1 } from './ChallengePointSchema.js';
import { PlayerClientPreferencesSchema_v1 } from './PlayerClientPreferencesSchema.js';

export const PlayerInfoSchema_v1 = z.object({
    challenges: z.array(ChallengeInfoSchema_v1),
    preferences: PlayerClientPreferencesSchema_v1,
    totalPoints: ChallengePointSchema_v1,
    categoryPoints: z.record(z.string(), ChallengePointSchema_v1),
}).strict() satisfies z.ZodType<Interfaces.ILOL_PlayerInfoDTO_v1>;
