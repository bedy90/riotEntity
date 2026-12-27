import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LeagueExp_LeagueEntryValidator
 *
 * @namespace LeagueExp
 * @version v4
 * @name ILeagueEntryDTO
 * @prefix LeagueExp_
 */
export class LeagueExp_LeagueEntryValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LeagueExpSchema.LeagueEntrySchema_v4.safeParse(obj);
	}

}
