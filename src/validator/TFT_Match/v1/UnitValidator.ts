import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_UnitValidator
 *
 * @namespace TFT_Match
 * @version v1
 * @name IUnitDTO
 * @prefix TFT_
 */
export class TFT_UnitValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_MatchSchema.UnitSchema_v1.safeParse(obj);
	}

}
