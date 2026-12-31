import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class GameNameValidator
 *
 * @namespace Common
 * @name GameName
 */
export class GameNameValidator {

	static validate(value: string): ZodSafeParseResult<string> {
		return Schemas.CommonSchema.GameNameSchema.safeParse(value);
	}

}
