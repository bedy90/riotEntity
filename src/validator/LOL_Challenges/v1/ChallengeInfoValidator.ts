import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LOL_ChallengeInfoValidator
 *
 * @namespace LOL_Challenges
 * @version v1
 * @name IChallengeInfoDTO
 * @prefix LOL_
 */
export class LOL_ChallengeInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_ChallengesSchema.ChallengeInfoSchema_v1.safeParse(obj);
	}

}
