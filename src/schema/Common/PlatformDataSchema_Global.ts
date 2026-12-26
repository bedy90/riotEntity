import { z } from 'zod';
import { Interfaces } from '../../index.js';
import { StatusSchema_Global } from './StatusSchema_Global.js';

export const PlatformDataSchema_Global = z.object({
    id: z.string(),
    name: z.string(),
    locales: z.array(z.string()),
    maintenances: z.array(StatusSchema_Global),
    incidents: z.array(StatusSchema_Global),
}).strict() satisfies z.ZodType<Interfaces.Common.IPlatformDataDTO_Global>;
