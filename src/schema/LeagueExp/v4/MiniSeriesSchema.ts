import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { MiniSeriesSchema_Global } from '../../Common/MiniSeriesSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`MiniSeriesSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ILeagueExp_MiniSeriesDTO_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const MiniSeriesSchema_v4 = MiniSeriesSchema_Global satisfies z.ZodType<Interfaces.ILeagueExp_MiniSeriesDTO_v4>;
