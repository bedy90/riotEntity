import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class GameCustomizationObjectValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name IGameCustomizationObject
 */
export class GameCustomizationObjectValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.GameCustomizationObjectSchema_v4.safeParse(obj);
	}

}
