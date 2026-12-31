import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ParticipantFramesValidator
 *
 * @namespace Match
 * @version v5
 * @name IParticipantFramesDTO
 */
export class ParticipantFramesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ParticipantFramesSchema_v5.safeParse(obj);
	}

}
