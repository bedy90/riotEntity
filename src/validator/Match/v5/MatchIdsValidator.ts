import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class MatchIdsValidator
 *
 * @namespace Match
 * @version v5
 * @name IMatchIds
 */
export class MatchIdsValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.MatchIdsSchema_v5.safeParse(obj);
	}

}
