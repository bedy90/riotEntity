import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_GameCustomizationObjectValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name IGameCustomizationObject
 * @prefix TFT_
 */
export class TFT_GameCustomizationObjectValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.GameCustomizationObjectSchema_v5.safeParse(obj);
	}

}
