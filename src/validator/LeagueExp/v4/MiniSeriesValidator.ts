import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class LeagueExp_MiniSeriesValidator
 *
 * @namespace LeagueExp
 * @version v4
 * @name IMiniSeriesDTO
 * @prefix LeagueExp_
 */
export class LeagueExp_MiniSeriesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.LeagueExpSchema.MiniSeriesSchema_v4.safeParse(obj);
	}

}
