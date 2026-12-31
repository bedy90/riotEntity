import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class FramesTimeLineValidator
 *
 * @namespace Match
 * @version v5
 * @name IFramesTimeLineDTO
 */
export class FramesTimeLineValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.FramesTimeLineSchema_v5.safeParse(obj);
	}

}
