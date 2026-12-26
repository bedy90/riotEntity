import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ObjectiveSchema_v5 } from './ObjectiveSchema.js';

export const ObjectivesSchema_v5 = z.object({
    baron: ObjectiveSchema_v5,
    champion: ObjectiveSchema_v5,
    dragon: ObjectiveSchema_v5,
    horde: ObjectiveSchema_v5,
    inhibitor: ObjectiveSchema_v5,
    riftHerald: ObjectiveSchema_v5,
    tower: ObjectiveSchema_v5,
}).strict() satisfies z.ZodType<Interfaces.IObjectivesDTO_v5>;
