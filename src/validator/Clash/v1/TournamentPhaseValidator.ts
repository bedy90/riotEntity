import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class Clash_TournamentPhaseValidator
 *
 * @namespace Clash
 * @version v1
 * @name ITournamentPhaseDTO
 * @prefix Clash_
 */
export class Clash_TournamentPhaseValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.ClashSchema.TournamentPhaseSchema_v1.safeParse(obj);
	}

}
