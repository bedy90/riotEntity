import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class StatusValidator
 *
 * @namespace LOL_Status
 * @version v4
 * @name IStatusDTO
 */
export class StatusValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_StatusSchema.StatusSchema_v4.safeParse(obj);
	}

}
