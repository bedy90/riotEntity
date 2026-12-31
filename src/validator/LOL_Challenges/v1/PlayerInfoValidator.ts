import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LOL_PlayerInfoValidator
 *
 * @namespace LOL_Challenges
 * @version v1
 * @name IPlayerInfoDTO
 * @prefix LOL_
 */
export class LOL_PlayerInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_ChallengesSchema.PlayerInfoSchema_v1.safeParse(obj);
	}

}
