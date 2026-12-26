import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class InfoValidator
 *
 * @namespace Match
 * @version v5
 * @name IInfoDTO
 */
export class InfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.InfoSchema_v5.safeParse(obj);
	}

}
