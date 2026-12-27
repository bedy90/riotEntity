import { ZodSafeParseResult } from 'zod';
import { Schemas } from '../../../index.js';

export class ActiveShardValidator {

    static validate(obj: any): ZodSafeParseResult<any> {
        return Schemas.AccountSchema.ActiveShardSchema_v1.safeParse(obj);
    }

}
