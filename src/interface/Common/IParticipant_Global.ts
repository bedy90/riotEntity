import { Declarations } from '../../index.js';

/**
 * Interface IParticipant_Global
 *
 * @namespace Global
 * @version v1
 * @name IParticipant_Global
 * @strict
 */
export interface IParticipant_Global {
    /**
     * The ID of the second summoner spell used by this participant
     */
    spell2Id: bigint;

    /**
     * The ID of the profile icon used by this participant
     */
    profileIconId: bigint;

    /**
     * Encrypted summoner ID of this participant
     */
    summonerId: string;

    /**
     * Encrypted puuid of this participant.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `Participant_GlobalSchema`, `skipValidation: true`).
     */
    puuid: Declarations.Puuid;

    /**
     * The ID of the champion played by this participant
     */
    championId: bigint;

    /**
     * The team ID of this participant, indicating the participant's team
     */
    teamId: bigint;

    /**
     * The ID of the first summoner spell used by this participant
     */
    spell1Id: bigint;
}