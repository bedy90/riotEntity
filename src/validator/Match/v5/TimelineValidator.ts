import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TimelineValidator
 *
 * @namespace Match
 * @version v5
 * @name ITimelineDTO
 */
export class TimelineValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.TimelineSchema_v5.safeParse(obj);
	}

}
