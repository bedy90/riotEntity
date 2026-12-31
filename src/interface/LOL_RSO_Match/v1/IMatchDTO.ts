import { Interfaces } from '../../../index.js';

/**
 * Interface IMatchDTO
 *
 * @namespace LOL_RSO_Match
 * @version v1
 * @name IMatchDTO
 * @prefix RSOMatch_
 * @strict
 * @remarks lol-rso-match-v1 retourne un MatchDto identique à celui de match-v5 (même shape ;
 * seuls le endpoint `/lol/rso-match/v1/...` et l'authentification RSO diffèrent). Réutilisé
 * directement par extension de `Match.v5.IMatchDTO_v5` plutôt que via un ancêtre Common (comme
 * League/LeagueExp), pour éviter de refactoriser les ~14 fichiers déjà en place pour Match/v5.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface IMatchDTO_v1 extends Interfaces.IMatchDTO_v5 {
}
