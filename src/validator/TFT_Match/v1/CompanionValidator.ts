import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_CompanionValidator
 *
 * @namespace TFT_Match
 * @version v1
 * @name ICompanionDTO
 * @prefix TFT_
 */
export class TFT_CompanionValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_MatchSchema.CompanionSchema_v1.safeParse(obj);
	}

}
