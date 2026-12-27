import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class RewardConfigValidator
 *
 * @namespace ChampionMastery
 * @version v4
 * @name IRewardConfigDTO
 */
export class RewardConfigValidator {

    static validate(obj: any): ZodSafeParseResult<any> {
        return Schemas.ChampionMasterySchema.RewardConfig_Schema_v4.safeParse(obj);
    }

}
