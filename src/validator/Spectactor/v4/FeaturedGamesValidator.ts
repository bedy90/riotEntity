import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class FeaturedGamesValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name IFeaturedGames
 */
export class FeaturedGamesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.FeaturedGamesSchema_v4.safeParse(obj);
	}

}
