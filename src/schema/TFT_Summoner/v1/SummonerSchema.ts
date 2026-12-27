import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { SummonerSchema_Global } from '../../Common/SummonerSchema_Global.js';

/**
 * `ITFT_SummonerDTO_v1` n'ajoute aucun champ propre à `Common.ISummonerDTO_Global`
 * (coquille `extends`, voir Groupe 5 du plan) : on réutilise directement le schéma Common
 * au lieu de dupliquer ses champs.
 */
/**
 * @remarks réutilise directement le schéma Common (`SummonerSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_SummonerDTO_v1` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const SummonerSchema_v1 = SummonerSchema_Global satisfies z.ZodType<Interfaces.ITFT_SummonerDTO_v1>;