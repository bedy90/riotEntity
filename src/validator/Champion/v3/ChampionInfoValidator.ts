import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ChampionInfoValidator
 *
 * @namespace Champion
 * @version v3
 * @name IChampionInfo
 */
export class ChampionInfoValidator {

    static validate(obj: any): ZodSafeParseResult<any> {
        return Schemas.ChampionSchema.ChampionInfoSchema_v3.safeParse(obj);
    }

}
