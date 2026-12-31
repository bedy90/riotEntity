import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ParticipantTimeLineValidator
 *
 * @namespace Match
 * @version v5
 * @name IParticipantTimeLineDTO
 */
export class ParticipantTimeLineValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ParticipantTimeLineSchema_v5.safeParse(obj);
	}

}
