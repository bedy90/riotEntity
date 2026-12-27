import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class Clash_PlayerValidator
 *
 * @namespace Clash
 * @version v1
 * @name IPlayerDTO
 * @prefix Clash_
 */
export class Clash_PlayerValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.ClashSchema.PlayerSchema_v1.safeParse(obj);
	}

}
