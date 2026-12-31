import { z } from 'zod';
import { Interfaces } from '../../../index.js';

export const ChampionInfoSchema_v3 = z.object({
    maxNewPlayerLevel: z.number().int().optional(),
    newplayer: z.array(z.number().int()),
    sr: z.array(z.number().int()),
})
.strict() satisfies z.ZodType<Interfaces.IChampionInfo_v3>;

// Typage TypeScript généré à partir du schéma Zod (optionnel)
// export type IChampionInfo_v3 = z.infer<typeof ChampionInfoV3Schema>;