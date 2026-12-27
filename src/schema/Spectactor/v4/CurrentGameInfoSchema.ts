import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { CurrentGameInfoSchema_Global } from '../../Common/CurrentGameInfoSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`CurrentGameInfoSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ICurrentGameInfo_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const CurrentGameInfoSchema_v4 = CurrentGameInfoSchema_Global satisfies z.ZodType<Interfaces.ICurrentGameInfo_v4>;
