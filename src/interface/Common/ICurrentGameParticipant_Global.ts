import { IGameCustomizationObject_Global } from './IGameCustomizationObject_Global.js';
import { IPerks_Global } from './IPerks_Global.js';
import { Declarations } from '../../index.js';

/**
 * Interface ICurrentGameParticipant_Global
 *
 * @namespace Global
 * @version v1
 * @name ICurrentGameParticipant_Global
 * @strict
 */
export interface ICurrentGameParticipant_Global {
    /**
     * 	The ID of the champion played by this participant
     */
    championId: bigint;

    /**
     * Perks / Runes Reforged Information
     */
    perks: IPerks_Global;

    /**
     * The ID of the profile icon used by this participant
     */
    profileIconId: bigint;

    /**
     * The team ID of this participant, indicating the participant's team
     */
    teamId: bigint;

    /**
     * The encrypted summoner ID of this participant
     * @removed
     */
    summonerId?: string;

    /**
     * 	The encrypted puuid of this participant.
     * @remarks `Declarations.Puuid` (type partagé, bornes définies une seule fois). Le schéma
     * utilise `z.string().length(78)` — `ts-to-zod` ne peut pas valider ce champ (limitation de
     * l'outil sur les types importés d'un autre fichier, voir `ts-to-zod.config.cjs`, entrée
     * `CurrentGameParticipant_GlobalSchema`, `skipValidation: true`).
     * @remarks `null` quand le joueur est anonyme (doc Riot) — nullable uniquement ici, pas dans
     * `Declarations.Puuid`/`PuuidSchema` partagé, aucun autre DTO ne documentant ce cas.
     */
    puuid: Declarations.Puuid | null;

    /**
     * 	The ID of the first summoner spell used by this participant
     */
    spell1Id: bigint;

    /**
     * The ID of the second summoner spell used by this participant
     */
    spell2Id: bigint;

    /**
     * List of Game Customizations
     */
    gameCustomizationObjects: IGameCustomizationObject_Global[];
}
