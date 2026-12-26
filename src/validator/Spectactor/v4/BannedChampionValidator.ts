import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class BannedChampionValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name IBannedChampion
 */
export class BannedChampionValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.BannedChampionSchema_v4.safeParse(obj);
	}

}
