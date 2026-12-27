import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class BanValidator
 *
 * @namespace Match
 * @version v5
 * @name IBanDTO
 */
export class BanValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.BanSchema_v5.safeParse(obj);
	}

}
