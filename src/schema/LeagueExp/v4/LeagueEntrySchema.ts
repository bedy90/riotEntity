import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { LeagueEntrySchema_Global } from '../../Common/LeagueEntrySchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`LeagueEntrySchema_Global`), sans `z.object()` propre.
 * `Interfaces.ILeagueExp_LeagueEntryDTO_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const LeagueEntrySchema_v4 = LeagueEntrySchema_Global satisfies z.ZodType<Interfaces.ILeagueExp_LeagueEntryDTO_v4>;
