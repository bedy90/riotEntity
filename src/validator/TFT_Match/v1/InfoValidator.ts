import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_InfoValidator
 *
 * @namespace TFT_Match
 * @version v1
 * @name IInfoDTO
 * @prefix TFT_
 */
export class TFT_InfoValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_MatchSchema.InfoSchema_v1.safeParse(obj);
	}

}
