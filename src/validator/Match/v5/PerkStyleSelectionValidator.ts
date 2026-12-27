import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class PerkStyleSelectionValidator
 *
 * @namespace Match
 * @version v5
 * @name IPerkStyleSelectionDTO
 */
export class PerkStyleSelectionValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.PerkStyleSelectionSchema_v5.safeParse(obj);
	}

}
