import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_LeagueEntryValidator
 *
 * @namespace TFT_League
 * @version v1
 * @name ILeagueEntryDTO
 * @prefix TFT_
 */
export class TFT_LeagueEntryValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_LeagueSchema.LeagueEntrySchema_v1.safeParse(obj);
	}

}
