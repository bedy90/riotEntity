import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MiniSeriesSchema_Global } from '../../Common/MiniSeriesSchema_Global.js';

/**
 * `IMiniSeriesDTO_v4` n'ajoute aucun champ propre à `Common.IMiniSeriesDTO_Global`
 * (coquille `extends`, voir Groupe 5 du plan) : on réutilise directement le schéma Common
 * au lieu de dupliquer ses champs.
 */
/**
 * @remarks réutilise directement le schéma Common (`MiniSeriesSchema_Global`), sans `z.object()` propre.
 * `Interfaces.IMiniSeriesDTO_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const MiniSeriesSchema_v4 = MiniSeriesSchema_Global satisfies z.ZodType<Interfaces.IMiniSeriesDTO_v4>;