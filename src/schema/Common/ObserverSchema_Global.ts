import { z } from 'zod';
import { Interfaces } from '../../index.js';

export const ObserverSchema_Global = z.object({
    encryptionKey: z.string(),
}).strict() satisfies z.ZodType<Interfaces.Common.IObserver_Global>;
