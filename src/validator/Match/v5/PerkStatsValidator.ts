import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class PerkStatsValidator
 *
 * @namespace Match
 * @version v5
 * @name IPerkStatsDTO
 */
export class PerkStatsValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.PerkStatsSchema_v5.safeParse(obj);
	}

}
