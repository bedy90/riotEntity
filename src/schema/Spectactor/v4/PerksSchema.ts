import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PerksSchema_Global } from '../../Common/PerksSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`PerksSchema_Global`), sans `z.object()` propre.
 * `Interfaces.IPerks_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const PerksSchema_v4 = PerksSchema_Global satisfies z.ZodType<Interfaces.IPerks_v4>;
