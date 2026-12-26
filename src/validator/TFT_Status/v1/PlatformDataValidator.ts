import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_PlatformDataValidator
 *
 * @namespace TFT_Status
 * @version v1
 * @name IPlatformDataDTO
 * @prefix TFT_
 */
export class TFT_PlatformDataValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_StatusSchema.PlatformDataSchema_v1.safeParse(obj);
	}

}
