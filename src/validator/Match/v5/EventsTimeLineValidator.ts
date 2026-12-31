import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class EventsTimeLineValidator
 *
 * @namespace Match
 * @version v5
 * @name IEventsTimeLineDTO
 */
export class EventsTimeLineValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.EventsTimeLineSchema_v5.safeParse(obj);
	}

}
