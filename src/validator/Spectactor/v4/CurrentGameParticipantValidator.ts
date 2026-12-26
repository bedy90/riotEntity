import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class CurrentGameParticipantValidator
 *
 * @namespace Spectactor
 * @version v4
 * @name ICurrentGameParticipant
 */
export class CurrentGameParticipantValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.SpectactorSchema.CurrentGameParticipantSchema_v4.safeParse(obj);
	}

}
