import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_TraitValidator
 *
 * @namespace TFT_Match
 * @version v1
 * @name ITraitDTO
 * @prefix TFT_
 */
export class TFT_TraitValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_MatchSchema.TraitSchema_v1.safeParse(obj);
	}

}
