import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class InfoTimeLineValidator
 *
 * @namespace Match
 * @version v5
 * @name IInfoTimeLineDTO
 */
export class InfoTimeLineValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.InfoTimeLineSchema_v5.safeParse(obj);
	}

}
