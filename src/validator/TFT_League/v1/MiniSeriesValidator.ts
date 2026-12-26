import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TFT_MiniSeriesValidator
 *
 * @namespace TFT_League
 * @version v1
 * @name IMiniSeriesDTO
 * @prefix TFT_
 */
export class TFT_MiniSeriesValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.TFT_LeagueSchema.MiniSeriesSchema_v1.safeParse(obj);
	}

}
