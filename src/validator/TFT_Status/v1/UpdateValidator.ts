import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_UpdateValidator
 *
 * @namespace TFT_Status
 * @version v1
 * @name IUpdateDTO
 * @prefix TFT_
 */
export class TFT_UpdateValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_StatusSchema.UpdateSchema_v1.safeParse(obj);
	}

}
