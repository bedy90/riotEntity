import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

/**
 * Class MatchParticipantValidator
 *
 * @namespace Match
 * @version v5
 * @name IParticipantDTO
 * @remarks Nommé `MatchParticipantValidator` (pas `ParticipantValidator`) pour ne pas entrer en
 * collision avec celui de `Spectactor` dans le barrel racine plat (`export *` de
 * `src/validator/index.ts`), même convention que `TFT_MatchParticipantValidator`.
 */
export class MatchParticipantValidator {

	static validate(obj: any): ZodSafeParseResult<any> {
		return Schemas.MatchSchema.ParticipantSchema_v5.safeParse(obj);
	}

}
