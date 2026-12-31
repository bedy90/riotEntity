import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class PuuidValidator
 *
 * @namespace Common
 * @name Puuid
 */
export class PuuidValidator {

	static validate(value: string): ZodSafeParseResult<string> {
		return Schemas.CommonSchema.PuuidSchema.safeParse(value);
	}

}
