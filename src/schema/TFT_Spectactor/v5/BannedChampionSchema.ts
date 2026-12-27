import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { BannedChampionSchema_Global } from '../../Common/BannedChampionSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`BannedChampionSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_BannedChampion_v5` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const BannedChampionSchema_v5 = BannedChampionSchema_Global satisfies z.ZodType<Interfaces.ITFT_BannedChampion_v5>;
