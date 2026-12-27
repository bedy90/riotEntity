import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { FeaturedGamesSchema_Global } from '../../Common/FeaturedGamesSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`FeaturedGamesSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_FeaturedGames_v5` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const FeaturedGamesSchema_v5 = FeaturedGamesSchema_Global satisfies z.ZodType<Interfaces.ITFT_FeaturedGames_v5>;
