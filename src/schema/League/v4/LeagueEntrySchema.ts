import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { LeagueEntrySchema_Global } from '../../Common/LeagueEntrySchema_Global.js';

/**
 * `ILeagueEntryDTO_v4` n'ajoute aucun champ propre à `Common.ILeagueEntryDTO_Global`
 * (coquille `extends`, voir Groupe 5 du plan) : on réutilise directement le schéma Common
 * au lieu de dupliquer ses champs.
 */
/**
 * @remarks réutilise directement le schéma Common (`LeagueEntrySchema_Global`), sans `z.object()` propre.
 * `Interfaces.ILeagueEntryDTO_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const LeagueEntrySchema_v4 = LeagueEntrySchema_Global satisfies z.ZodType<Interfaces.ILeagueEntryDTO_v4>;
