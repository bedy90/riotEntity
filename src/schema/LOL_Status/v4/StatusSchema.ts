import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { StatusSchema_Global } from '../../Common/StatusSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`StatusSchema_Global`), sans `z.object()` propre.
 * `Interfaces.IStatusDTO_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const StatusSchema_v4 = StatusSchema_Global satisfies z.ZodType<Interfaces.IStatusDTO_v4>;
