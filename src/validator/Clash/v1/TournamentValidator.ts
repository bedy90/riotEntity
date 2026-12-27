import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class Clash_TournamentValidator
 *
 * @namespace Clash
 * @version v1
 * @name ITournamentDTO
 * @prefix Clash_
 */
export class Clash_TournamentValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.ClashSchema.TournamentSchema_v1.safeParse(obj);
	}

}
