import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PlatformDataSchema_Global } from '../../Common/PlatformDataSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`PlatformDataSchema_Global`), sans `z.object()` propre.
 * `Interfaces.IPlatformDataDTO_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const PlatformDataSchema_v4 = PlatformDataSchema_Global satisfies z.ZodType<Interfaces.IPlatformDataDTO_v4>;
