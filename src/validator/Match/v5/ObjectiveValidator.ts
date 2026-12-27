import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ObjectiveValidator
 *
 * @namespace Match
 * @version v5
 * @name IObjectiveDTO
 */
export class ObjectiveValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ObjectiveSchema_v5.safeParse(obj);
	}

}
