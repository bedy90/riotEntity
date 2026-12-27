import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class FeaturedGameInfoValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name IFeaturedGameInfo
 */
export class FeaturedGameInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.FeaturedGameInfoSchema_v4.safeParse(obj);
	}

}
