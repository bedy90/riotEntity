import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class DamageStatsValidator
 *
 * @namespace Match
 * @version v5
 * @name IDamageStatsDTO
 */
export class DamageStatsValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.DamageStatsSchema_v5.safeParse(obj);
	}

}
