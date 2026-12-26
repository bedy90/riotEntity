import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { CurrentGameParticipantSchema_Global } from '../../Common/CurrentGameParticipantSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`CurrentGameParticipantSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_CurrentGameParticipant_v5` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const CurrentGameParticipantSchema_v5 = CurrentGameParticipantSchema_Global satisfies z.ZodType<Interfaces.ITFT_CurrentGameParticipant_v5>;
