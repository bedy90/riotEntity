import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_LeagueListValidator
 *
 * @namespace TFT_League
 * @version v1
 * @name ILeagueListDTO
 * @prefix TFT_
 */
export class TFT_LeagueListValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_LeagueSchema.LeagueListSchema_v1.safeParse(obj);
	}

}
