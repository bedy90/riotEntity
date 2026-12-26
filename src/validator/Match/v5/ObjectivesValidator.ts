import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ObjectivesValidator
 *
 * @namespace Match
 * @version v5
 * @name IObjectivesDTO
 */
export class ObjectivesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ObjectivesSchema_v5.safeParse(obj);
	}

}
