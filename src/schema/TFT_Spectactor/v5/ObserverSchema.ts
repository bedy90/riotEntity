import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { ObserverSchema_Global } from '../../Common/ObserverSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`ObserverSchema_Global`), sans `z.object()` propre.
 * `Interfaces.ITFT_Observer_v5` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const ObserverSchema_v5 = ObserverSchema_Global satisfies z.ZodType<Interfaces.ITFT_Observer_v5>;
