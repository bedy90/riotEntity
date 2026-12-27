import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ContentValidator
 *
 * @namespace LOL_Status
 * @version v4
 * @name IContentDTO
 */
export class ContentValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LOL_StatusSchema.ContentSchema_v4.safeParse(obj);
	}

}
