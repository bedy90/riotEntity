import { z } from 'zod';
import { Interfaces, Declarations } from '../../index.js';
import { BannedChampionSchema_Global } from './BannedChampionSchema_Global.js';
import { CurrentGameParticipantSchema_Global } from './CurrentGameParticipantSchema_Global.js';
import { ObserverSchema_Global } from './ObserverSchema_Global.js';

export const CurrentGameInfoSchema_Global = z.object({
    gameId: z.bigint(),
    /**
     * `z.enum()` + `| string` : reproduit `Declarations.GameType | string` /
     * `Declarations.GameMode | string`. `ts-to-zod` ne peut pas valider ces champs (limitation de
     * l'outil sur les types importés d'un autre fichier — voir `ts-to-zod.config.cjs`, entrée
     * `CurrentGameInfo_GlobalSchema`, `skipValidation: true`), mais `tsc --strict` confirme que
     * cette combinaison satisfait bien le type de l'interface.
     */
    gameType: z.union([z.enum(Declarations.GameType), z.string()]),
    gameStartTime: z.bigint(),
    mapId: z.bigint(),
    gameLength: z.bigint(),
    platformId: z.string(),
    gameMode: z.union([z.enum(Declarations.GameMode), z.string()]),
    bannedChampions: z.array(BannedChampionSchema_Global),
    gameQueueConfigId: z.bigint(),
    observers: ObserverSchema_Global,
    participants: z.array(CurrentGameParticipantSchema_Global),
}).strict() satisfies z.ZodType<Interfaces.Common.ICurrentGameInfo_Global>;
