import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_MatchParticipantValidator
 *
 * @namespace TFT_Match
 * @version v1
 * @name IParticipantDTO
 * @prefix TFT_
 */
export class TFT_MatchParticipantValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_MatchSchema.ParticipantSchema_v1.safeParse(obj);
	}

}
