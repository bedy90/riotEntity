import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

export class AccountRegionValidator {

    static validate(obj: any): ZodSafeParseResult<any> {
        return Schemas.AccountSchema.AccountRegionSchema_v1.safeParse(obj);
    }

}
