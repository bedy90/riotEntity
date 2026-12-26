import { z } from 'zod';
import { Interfaces, Declarations } from '../../../index.js';
import { MiniSeriesSchema_Global } from '../../Common/MiniSeriesSchema_Global.js';

/**
 * @remarks Pas un alias de LeagueEntrySchema_Global : contrairement aux autres namespaces
 * (League, LeagueExp), ITFT_LeagueEntryDTO_v1 ajoute ses propres champs (ratedTier,
 * ratedRating) en plus de ceux hérités de Common.ILeagueEntryDTO_Global.
 */
export const LeagueEntrySchema_v1 = z.object({
    leagueId: z.string(),
    summonerId: z.string({ error: (issue) => issue.input === undefined ? 'summonerId is required' : 'not a string' })
        .max(63, { message: 'summonerId : Must be 63 characters long' })
        .nonempty({ message: 'summonerId is required' }).optional(),
    puuid: z.string({ error: (issue) => issue.input === undefined ? 'puuid is required' : 'not a string' })
        .length(78, { message: 'puuid : Must be 78 characters long' })
        .nonempty({ message: 'puuid is required' }),
    /**
     * `z.enum()` + `| string` : reproduit `Declarations.QueueType | string` (hérité de
     * `Common.ILeagueEntryDTO_Global`). `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier — voir `ts-to-zod.config.cjs`, entrée
     * `LeagueEntrySchema` (TFT_League), `skipValidation: true`), mais `tsc --strict` confirme que
     * cette combinaison satisfait bien le type de l'interface.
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
    ratedTier: z.string(),
    ratedRating: z.string(),
}).strict() satisfies z.ZodType<Interfaces.ITFT_LeagueEntryDTO_v1>;
