import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class PerksValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name IPerks
 */
export class PerksValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.PerksSchema_v4.safeParse(obj);
	}

}
