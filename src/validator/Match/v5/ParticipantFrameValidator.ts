import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ParticipantFrameValidator
 *
 * @namespace Match
 * @version v5
 * @name IParticipantFrameDTO
 */
export class ParticipantFrameValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ParticipantFrameSchema_v5.safeParse(obj);
	}

}
