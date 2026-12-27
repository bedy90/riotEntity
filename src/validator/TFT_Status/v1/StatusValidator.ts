import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_StatusValidator
 *
 * @namespace TFT_Status
 * @version v1
 * @name IStatusDTO
 * @prefix TFT_
 */
export class TFT_StatusValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_StatusSchema.StatusSchema_v1.safeParse(obj);
	}

}
