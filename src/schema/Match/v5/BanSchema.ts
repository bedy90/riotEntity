import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const BanSchema_v5 = z.object({
    championId: z.number().int(),
    pickTurn: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.IBanDTO_v5>;
