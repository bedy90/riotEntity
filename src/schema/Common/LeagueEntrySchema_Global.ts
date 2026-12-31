import { z } from 'zod';
import { Interfaces, Declarations } from '../../index.js';
import { MiniSeriesSchema_Global } from './MiniSeriesSchema_Global.js';
import { PuuidSchema } from './Fields/PuuidSchema.js';

export const LeagueEntrySchema_Global = z.object({
    leagueId: z.string(),
    summonerId: z.string({ error: 'not a string' })
        .max(63, { message: 'summonerId : Must be 63 characters long' })
        .nonempty({ message: 'summonerId is required' }).optional(),
    puuid: PuuidSchema,
    /**
     * `z.enum()` + `| string` : reproduit `Declarations.QueueType | string`. `ts-to-zod` ne
     * peut pas valider ce champ (limitation de l'outil sur les types importés d'un autre fichier —
     * voir `ts-to-zod.config.cjs`, entrée `LeagueEntry_GlobalSchema`, `skipValidation: true`), mais
     * `tsc --strict` confirme que cette combinaison satisfait bien le type de l'interface.
     */
    queueType: z.union([z.enum(Declarations.QueueType), z.string()]),
    tier: z.string(),
    rank: z.string(),
    leaguePoints: z.number().int().min(0),
    wins: z.number().int().min(0),
    losses: z.number().int().min(0),
    hotStreak: z.boolean(),
    veteran: z.boolean(),
    freshBlood: z.boolean(),
    inactive: z.boolean(),
    miniSeries: MiniSeriesSchema_Global.optional(),
}).strict() satisfies z.ZodType<Interfaces.Common.ILeagueEntryDTO_Global>;
