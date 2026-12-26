import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { CompanionSchema_v1 } from './CompanionSchema.js';
import { TraitSchema_v1 } from './TraitSchema.js';
import { UnitSchema_v1 } from './UnitSchema.js';

export const ParticipantSchema_v1 = z.object({
    companion: CompanionSchema_v1,
    gold_left: z.number().int(),
    last_round: z.number().int(),
    level: z.number().int(),
    placement: z.number().int(),
    players_eliminated: z.number().int(),
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    time_eliminated: z.number().int(),
    total_damage_to_players: z.number().int(),
    traits: z.array(TraitSchema_v1),
    units: z.array(UnitSchema_v1),
}).strict() satisfies z.ZodType<Interfaces.ITFT_ParticipantDTO_v1>;
