import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TagLineValidator
 *
 * @namespace Common
 * @name TagLine
 */
export class TagLineValidator {

	static validate(value: string): ZodSafeParseResult<string> {
		return Schemas.CommonSchema.TagLineSchema.safeParse(value);
	}

}
