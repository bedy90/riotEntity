import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { FeaturedGameInfoSchema_Global } from '../../Common/FeaturedGameInfoSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`FeaturedGameInfoSchema_Global`), sans `z.object()` propre.
 * `Interfaces.IFeaturedGameInfo_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const FeaturedGameInfoSchema_v4 = FeaturedGameInfoSchema_Global satisfies z.ZodType<Interfaces.IFeaturedGameInfo_v4>;
