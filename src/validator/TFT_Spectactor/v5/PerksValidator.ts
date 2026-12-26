import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_PerksValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name IPerks
 * @prefix TFT_
 */
export class TFT_PerksValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.PerksSchema_v5.safeParse(obj);
	}

}
