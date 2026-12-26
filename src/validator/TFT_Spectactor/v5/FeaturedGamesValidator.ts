import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_FeaturedGamesValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name IFeaturedGames
 * @prefix TFT_
 */
export class TFT_FeaturedGamesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.FeaturedGamesSchema_v5.safeParse(obj);
	}

}
