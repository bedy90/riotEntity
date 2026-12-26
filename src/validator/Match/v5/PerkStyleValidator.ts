import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class PerkStyleValidator
 *
 * @namespace Match
 * @version v5
 * @name IPerkStyleDTO
 */
export class PerkStyleValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.PerkStyleSchema_v5.safeParse(obj);
	}

}
