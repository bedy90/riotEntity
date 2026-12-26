import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class MissionsValidator
 *
 * @namespace Match
 * @version v5
 * @name IMissionsDTO
 */
export class MissionsValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.MissionsSchema_v5.safeParse(obj);
	}

}
