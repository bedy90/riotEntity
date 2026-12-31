import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LOL_PlayerClientPreferencesValidator
 *
 * @namespace LOL_Challenges
 * @version v1
 * @name IPlayerClientPreferencesDTO
 * @prefix LOL_
 */
export class LOL_PlayerClientPreferencesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_ChallengesSchema.PlayerClientPreferencesSchema_v1.safeParse(obj);
	}

}
