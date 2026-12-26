import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LOL_ChallengeConfigInfoValidator
 *
 * @namespace LOL_Challenges
 * @version v1
 * @name IChallengeConfigInfoDTO
 * @prefix LOL_
 */
export class LOL_ChallengeConfigInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_ChallengesSchema.ChallengeConfigInfoSchema_v1.safeParse(obj);
	}

}
