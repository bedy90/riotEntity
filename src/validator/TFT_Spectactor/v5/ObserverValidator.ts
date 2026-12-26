import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_ObserverValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name IObserver
 * @prefix TFT_
 */
export class TFT_ObserverValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.ObserverSchema_v5.safeParse(obj);
	}

}
