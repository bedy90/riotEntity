import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class PlatformDataValidator
 *
 * @namespace LOL_Status
 * @version v4
 * @name IPlatformDataDTO
 */
export class PlatformDataValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_StatusSchema.PlatformDataSchema_v4.safeParse(obj);
	}

}
