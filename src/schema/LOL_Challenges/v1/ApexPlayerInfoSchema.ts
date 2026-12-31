import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PuuidSchema } from '../../Common/Fields/PuuidSchema.js';

export const ApexPlayerInfoSchema_v1 = z.object({
    puuid: PuuidSchema,
    value: z.number(),
    position: z.number().int(),
}).strict() satisfies z.ZodType<Interfaces.ILOL_ApexPlayerInfoDTO_v1>;
