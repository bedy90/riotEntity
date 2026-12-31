import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const MatchIdsSchema_v5 = z.array(z.string()) satisfies z.ZodType<Interfaces.IMatchIds_v5>;
