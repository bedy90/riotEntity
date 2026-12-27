import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_MetadataValidator
 *
 * @namespace TFT_Match
 * @version v1
 * @name IMetadataDTO
 * @prefix TFT_
 */
export class TFT_MetadataValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_MatchSchema.MetadataSchema_v1.safeParse(obj);
	}

}
