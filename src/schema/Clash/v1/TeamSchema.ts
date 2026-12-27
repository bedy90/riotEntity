import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PlayerSchema_v1 } from './PlayerSchema.js';

export const TeamSchema_v1 = z.object({
    id: z.string(),
    tournamentId: z.number().int(),
    name: z.string(),
    iconId: z.number().int(),
    tier: z.number().int(),
    captain: z.string(),
    abbreviation: z.string(),
    players: z.array(PlayerSchema_v1),
}).strict() satisfies z.ZodType<Interfaces.IClash_TeamDTO_v1>;
