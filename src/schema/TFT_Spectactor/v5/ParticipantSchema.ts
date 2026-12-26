import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ParticipantSchema_Global } from '../../Common/ParticipantSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`ParticipantSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_Participant_v5` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const ParticipantSchema_v5 = ParticipantSchema_Global satisfies z.ZodType<Interfaces.ITFT_Participant_v5>;
