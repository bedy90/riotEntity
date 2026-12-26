import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ContentSchema_Global } from '../../Common/ContentSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`ContentSchema_Global`), sans `z.object()` propre.
 * `Interfaces.IContentDTO_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const ContentSchema_v4 = ContentSchema_Global satisfies z.ZodType<Interfaces.IContentDTO_v4>;
