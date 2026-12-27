import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_ParticipantValidator
 *
 * @namespace TFT_Spectactor
 * @version v5
 * @name IParticipant
 * @prefix TFT_
 */
export class TFT_ParticipantValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_SpectactorSchema.ParticipantSchema_v5.safeParse(obj);
	}

}
