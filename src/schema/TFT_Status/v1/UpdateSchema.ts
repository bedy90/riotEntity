import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { UpdateSchema_Global } from '../../Common/UpdateSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`UpdateSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_UpdateDTO_v1` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const UpdateSchema_v1 = UpdateSchema_Global satisfies z.ZodType<Interfaces.ITFT_UpdateDTO_v1>;
