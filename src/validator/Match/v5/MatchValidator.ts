import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class MatchValidator
 *
 * @namespace Match
 * @version v5
 * @name IMatchDTO
 */
export class MatchValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.MatchSchema_v5.safeParse(obj);
	}

}
