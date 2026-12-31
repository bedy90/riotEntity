import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LOL_ChallengePointValidator
 *
 * @namespace LOL_Challenges
 * @version v1
 * @name IChallengePointDTO
 * @prefix LOL_
 */
export class LOL_ChallengePointValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_ChallengesSchema.ChallengePointSchema_v1.safeParse(obj);
	}

}
