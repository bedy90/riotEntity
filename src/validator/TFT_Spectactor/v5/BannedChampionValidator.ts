import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_BannedChampionValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name IBannedChampion
 * @prefix TFT_
 */
export class TFT_BannedChampionValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.BannedChampionSchema_v5.safeParse(obj);
	}

}
