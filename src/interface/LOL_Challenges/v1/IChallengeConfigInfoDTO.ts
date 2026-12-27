import { Declarations } from '../../../index.js';

/**
 * Interface IChallengeConfigInfoDTO
 *
 * @namespace LoL_Challenges
 * @version v1
 * @name IChallengeConfigInfoDTO
 * @prefix LOL_
 * @strict
 */
export interface IChallengeConfigInfoDTO_v1 {
    id: number;

    /**
     * @remarks `Record` (et non `Map`) : la réponse de l'API Riot est du JSON désérialisé, donc un
     * objet JS simple à l'exécution, jamais une vraie instance `Map` — `Map` était un typage
     * incorrect qui aurait fait échouer `z.map()` sur toute donnée réelle (vérifié : `z.map()`
     * rejette un objet JS simple, seul `z.record()` l'accepte).
     */
    localizedNames: Record<string, Record<string, string>>;

    /**
     * - DISABLED - not visible and not calculated, HIDDEN - not visible, but calculated, ENABLED - visible and calculated, ARCHIVED - visible, but not calculated
     * @remarks `Declarations.State` (enum centralisé, réutilisable) ; `| number` reste permissif si
     * Riot ajoute une valeur non listée. Le schéma utilise `z.enum()` — voir ce champ dans
     * `ChallengeConfigInfoSchema.ts` pour la raison du bypass de `ts-to-zod` (limitation connue de
     * l'outil sur les types importés d'un autre fichier, voir Groupe 2 tâche 5 / audit ultérieur).
     */
    state: Declarations.State | number;

    /**
     * LIFETIME - stats are incremented without reset, SEASON - stats are accumulated by season and reset at the beginning of new season
     * @remarks `Declarations.Tracking`, voir `state` ci-dessus pour la raison.
     */
    tracking: Declarations.Tracking | number;

    startTimestamp: number;

    endTimestamp: number;

    leaderboard: boolean;

    /**
     * @remarks `Record` (et non `Map`), voir `localizedNames` ci-dessus pour la raison.
     */
    thresholds: Record<string, number>;
}
