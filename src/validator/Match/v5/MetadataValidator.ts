import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class MetadataValidator
 *
 * @namespace Match
 * @version v5
 * @name IMetadataDTO
 */
export class MetadataValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.MetadataSchema_v5.safeParse(obj);
	}

}
