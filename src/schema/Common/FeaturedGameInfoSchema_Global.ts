import { z } from 'zod';
import { Interfaces, Declarations } from '../../index.js';
import { BannedChampionSchema_Global } from './BannedChampionSchema_Global.js';
import { ObserverSchema_Global } from './ObserverSchema_Global.js';
import { ParticipantSchema_Global } from './ParticipantSchema_Global.js';

export const FeaturedGameInfoSchema_Global = z.object({
    /**
     * `z.enum()` + `| string` : reproduit `Declarations.GameMode | string`. `ts-to-zod` ne
     * peut pas valider ces deux champs (limitation de l'outil sur les types importés d'un autre
     * fichier — voir `ts-to-zod.config.cjs`, entrée `FeaturedGameInfo_GlobalSchema`,
     * `skipValidation: true`), mais `tsc --strict` confirme que cette combinaison satisfait bien
     * le type de l'interface.
     */
    gameMode: z.union([z.enum(Declarations.GameMode), z.string()]),
    gameLength: z.bigint(),
    mapId: z.bigint(),
    gameType: z.union([z.enum(Declarations.GameType), z.string()]),
    bannedChampions: z.array(BannedChampionSchema_Global),
    gameId: z.bigint(),
    observers: ObserverSchema_Global,
    gameQueueConfigId: z.bigint(),
    participants: z.array(ParticipantSchema_Global),
    platformId: z.string(),
}).strict() satisfies z.ZodType<Interfaces.Common.IFeaturedGameInfo_Global>;
