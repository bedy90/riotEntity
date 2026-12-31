import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MatchSchema_v5 } from '../../Match/v5/MatchSchema.js';

/**
 * @remarks réutilise directement le schéma de Match/v5 (`MatchSchema_v5`), sans `z.object()` propre,
 * car `Interfaces.IRSOMatch_MatchDTO_v1` `extends` `IMatchDTO_v5` sans ajouter ni redéfinir aucun
 * champ : lol-rso-match-v1 retourne un MatchDto identique à match-v5. Pas de type Common partagé
 * ici (contrairement à League/LeagueExp), pour éviter de refactoriser les fichiers de Match/v5.
 */
export const MatchSchema_v1 = MatchSchema_v5 satisfies z.ZodType<Interfaces.IRSOMatch_MatchDTO_v1>;
