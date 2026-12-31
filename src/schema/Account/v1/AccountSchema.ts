import { z } from 'zod';
import { Interfaces } from '../../../index.js';
import { PuuidSchema } from '../../Common/Fields/PuuidSchema.js';
import { GameNameSchema } from '../../Common/Fields/GameNameSchema.js';
import { TagLineSchema } from '../../Common/Fields/TagLineSchema.js';

export const AccountSchema_v1 = z.object({
    puuid: PuuidSchema,
    gameName: GameNameSchema.optional(),
    tagLine: TagLineSchema.optional(),
})
    // .strict() : All property is mandatory
    // satisfies : validate interface type
    .strict() satisfies z.ZodType<Interfaces.IAccountDTO>;