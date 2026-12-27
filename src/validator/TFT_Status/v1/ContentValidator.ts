import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_ContentValidator
 *
 * @namespace TFT_Status
 * @version v1
 * @name IContentDTO
 * @prefix TFT_
 */
export class TFT_ContentValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_StatusSchema.ContentSchema_v1.safeParse(obj);
	}

}
