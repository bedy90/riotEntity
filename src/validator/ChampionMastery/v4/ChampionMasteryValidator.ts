import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ChampionMasteryValidator
 *
 * @namespace ChampionMastery
 * @version v4
 * @name IChampionMasteryDTO
 */
export class ChampionMasteryValidator {

    static validate(obj: any): ZodSafeParseResult<any> {
        return Schemas.ChampionMasterySchema.ChampionMasterySchema_v4.safeParse(obj);
    }

}
