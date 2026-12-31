import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ReplayValidator
 *
 * @namespace Match
 * @version v5
 * @name IReplayDTO
 */
export class ReplayValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ReplaySchema_v5.safeParse(obj);
	}

}
