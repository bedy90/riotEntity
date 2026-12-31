import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class RSOMatch_MatchValidator
 *
 * @namespace LOL_RSO_Match
 * @version v1
 * @name IMatchDTO
 * @prefix RSOMatch_
 */
export class RSOMatch_MatchValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_RSO_MatchSchema.MatchSchema_v1.safeParse(obj);
	}

}
