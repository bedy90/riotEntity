import { z } from 'zod';
import { Interfaces, Declarations } from '../../../index.js';
import { ParticipantSchema_v5 } from './ParticipantSchema.js';
import { TeamSchema_v5 } from './TeamSchema.js';

export const InfoSchema_v5 = z.object({
    endOfGameResult: z.string(),
    gameCreation: z.bigint(),
    gameDuration: z.bigint(),
    gameEndTimestamp: z.bigint(),
    gameId: z.bigint(),
    /**
     * `z.enum()` + `| string` : reproduit `Declarations.GameMode | string` /
     * `Declarations.GameType | string`. `ts-to-zod` ne peut pas valider ces champs (limitation de
     * l'outil sur les types importés d'un autre fichier — voir `ts-to-zod.config.cjs`, entrée
     * `Match_InfoSchema`, `skipValidation: true`), mais `tsc --strict` confirme que cette
     * combinaison satisfait bien le type de l'interface.
     */
    gameMode: z.union([z.enum(Declarations.GameMode), z.string()]),
    gameName: z.string(),
    gameStartTimestamp: z.bigint(),
    gameType: z.union([z.enum(Declarations.GameType), z.string()]),
    gameVersion: z.string(),
    mapId: z.number().int(),
    participants: z.array(ParticipantSchema_v5),
    platformId: z.string(),
    queueId: z.number().int(),
    teams: z.array(TeamSchema_v5),
    tournamentCode: z.string(),
}).strict() satisfies z.ZodType<Interfaces.IInfoDTO_v5>;
