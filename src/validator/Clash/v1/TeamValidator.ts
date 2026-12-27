import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class Clash_TeamValidator
 *
 * @namespace Clash
 * @version v1
 * @name ITeamDTO
 * @prefix Clash_
 */
export class Clash_TeamValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.ClashSchema.TeamSchema_v1.safeParse(obj);
	}

}
