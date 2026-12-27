import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LOL_ApexPlayerInfoValidator
 *
 * @namespace LOL_Challenges
 * @version v1
 * @name IApexPlayerInfoDTO
 * @prefix LOL_
 */
export class LOL_ApexPlayerInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_ChallengesSchema.ApexPlayerInfoSchema_v1.safeParse(obj);
	}

}
