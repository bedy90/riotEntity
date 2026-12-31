import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class PositionValidator
 *
 * @namespace Match
 * @version v5
 * @name IPositionDTO
 */
export class PositionValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.PositionSchema_v5.safeParse(obj);
	}

}
