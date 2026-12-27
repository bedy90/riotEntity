import { z } from 'zod';
import { Interfaces } from '../../index.js';
import { FeaturedGameInfoSchema_Global } from './FeaturedGameInfoSchema_Global.js';

export const FeaturedGamesSchema_Global = z.object({
    gameList: z.array(FeaturedGameInfoSchema_Global),
    clientRefreshInterval: z.bigint(),
}).strict() satisfies z.ZodType<Interfaces.Common.IFeaturedGames_Global>;
