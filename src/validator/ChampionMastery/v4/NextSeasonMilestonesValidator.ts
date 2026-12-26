import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class NextSeasonMilestonesValidator
 *
 * @namespace ChampionMastery
 * @version v4
 * @name INextSeasonMilestonesDTO
 */
export class NextSeasonMilestonesValidator {

    static validate(obj: any): ZodSafeParseResult<any> {
        return Schemas.ChampionMasterySchema.NextSeasonMilestones_Schema_v4.safeParse(obj);
    }

}
