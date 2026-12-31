import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class MetadataTimeLineValidator
 *
 * @namespace Match
 * @version v5
 * @name IMetadataTimeLineDTO
 */
export class MetadataTimeLineValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.MetadataTimeLineSchema_v5.safeParse(obj);
	}

}
