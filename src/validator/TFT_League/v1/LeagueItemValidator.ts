import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_LeagueItemValidator
 *
 * @namespace TFT_League
 * @version v1
 * @name ILeagueItemDTO
 * @prefix TFT_
 */
export class TFT_LeagueItemValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_LeagueSchema.LeagueItemSchema_v1.safeParse(obj);
	}

}
