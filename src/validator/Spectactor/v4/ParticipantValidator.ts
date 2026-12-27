import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ParticipantValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name IParticipant
 */
export class ParticipantValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.ParticipantSchema_v4.safeParse(obj);
	}

}
