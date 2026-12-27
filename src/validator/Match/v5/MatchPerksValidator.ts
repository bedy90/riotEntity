import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class MatchPerksValidator
 *
 * @namespace Match
 * @version v5
 * @name IPerksDTO
 * @remarks Nommé `MatchPerksValidator` (pas `PerksValidator`) pour ne pas entrer en collision
 * avec celui de `Spectactor` dans le barrel racine plat (`export *` de `src/validator/index.ts`).
 */
export class MatchPerksValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.PerksSchema_v5.safeParse(obj);
	}

}
