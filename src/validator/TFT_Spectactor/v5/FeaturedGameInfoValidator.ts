import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_FeaturedGameInfoValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name IFeaturedGameInfo
 * @prefix TFT_
 */
export class TFT_FeaturedGameInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.FeaturedGameInfoSchema_v5.safeParse(obj);
	}

}
