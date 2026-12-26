import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_CurrentGameParticipantValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name ICurrentGameParticipant
 * @prefix TFT_
 */
export class TFT_CurrentGameParticipantValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.CurrentGameParticipantSchema_v5.safeParse(obj);
	}

}
