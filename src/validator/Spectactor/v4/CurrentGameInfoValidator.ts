import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class CurrentGameInfoValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name ICurrentGameInfo
 */
export class CurrentGameInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.CurrentGameInfoSchema_v4.safeParse(obj);
	}

}
