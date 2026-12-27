import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ObserverValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name IObserver
 */
export class ObserverValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.ObserverSchema_v4.safeParse(obj);
	}

}
