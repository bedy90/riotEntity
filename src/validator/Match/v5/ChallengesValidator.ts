import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ChallengesValidator
 *
 * @namespace Match
 * @version v5
 * @name IChallengesDTO
 */
export class ChallengesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ChallengesSchema_v5.safeParse(obj);
	}

}
