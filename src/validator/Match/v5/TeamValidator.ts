import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class TeamValidator
 *
 * @namespace Match
 * @version v5
 * @name ITeamDTO
 */
export class TeamValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.TeamSchema_v5.safeParse(obj);
	}

}
