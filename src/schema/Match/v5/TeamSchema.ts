import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { BanSchema_v5 } from './BanSchema.js';
import { ObjectivesSchema_v5 } from './ObjectivesSchema.js';

export const TeamSchema_v5 = z.object({
    bans: z.array(BanSchema_v5),
    objectives: ObjectivesSchema_v5,
    teamId: z.number().int(),
    win: z.boolean(),
}).strict() satisfies z.ZodType<Interfaces.ITeamDTO_v5>;
