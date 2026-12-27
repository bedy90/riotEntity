import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_CurrentGameInfoValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name ICurrentGameInfo
 * @prefix TFT_
 */
export class TFT_CurrentGameInfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.CurrentGameInfoSchema_v5.safeParse(obj);
	}

}
