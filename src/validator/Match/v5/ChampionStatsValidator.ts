import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class ChampionStatsValidator
 *
 * @namespace Match
 * @version v5
 * @name IChampionStatsDTO
 */
export class ChampionStatsValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ChampionStatsSchema_v5.safeParse(obj);
	}

}
