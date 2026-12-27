import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { FeaturedGameInfoSchema_Global } from '../../Common/FeaturedGameInfoSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`FeaturedGameInfoSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_FeaturedGameInfo_v5` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const FeaturedGameInfoSchema_v5 = FeaturedGameInfoSchema_Global satisfies z.ZodType<Interfaces.ITFT_FeaturedGameInfo_v5>;
