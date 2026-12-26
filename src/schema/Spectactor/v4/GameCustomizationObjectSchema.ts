import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { GameCustomizationObjectSchema_Global } from '../../Common/GameCustomizationObjectSchema_Global.js';

/**
 * @remarks réutilise directement le schéma Common (`GameCustomizationObjectSchema_Global`), sans `z.object()` propre.
 * `Interfaces.IGameCustomizationObject_v4` est une interface qui `extends` le type `_Global` correspondant sans ajouter ni
 * redéfinir aucun champ — le schéma Common est donc déjà structurellement identique, pas besoin
 * de le redupliquer.
 */
export const GameCustomizationObjectSchema_v4 = GameCustomizationObjectSchema_Global satisfies z.ZodType<Interfaces.IGameCustomizationObject_v4>;
