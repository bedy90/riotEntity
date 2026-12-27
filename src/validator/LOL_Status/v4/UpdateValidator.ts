import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class UpdateValidator
 *
 * @namespace LOL_Status
 * @version v4
 * @name IUpdateDTO
 */
export class UpdateValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_StatusSchema.UpdateSchema_v4.safeParse(obj);
	}

}
