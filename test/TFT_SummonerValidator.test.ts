import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid TFT SummonerDTO - Validate using validator', () => {

    test('Using JSON object is valid', () => {
        const jsonObject = {
            puuid: validPuuid,
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n,
        };

        let result: any = Validators.TFT_SummonerValidator.validate(jsonObject);

        if (!result.success) {
            console.log(result.error);
        }

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using interface version without optional revisionDate, is valid', () => {
        const intBySpecificVersion: Interfaces.ITFT_SummonerDTO_v1 = {
            puuid: validPuuid,
            profileIconId: 1433,
            summonerLevel: 351n,
        };

        let result: any = Validators.TFT_SummonerValidator.validate(intBySpecificVersion);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid TFT SummonerDTO - Validate using validator', () => {

    test('Using a missing puuid, invalid data', () => {
        const jsonObject = {
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n,
        };

        let result = Validators.TFT_SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('puuid is required');
    });

    test('Using a summonerLevel sent as a number instead of bigint, invalid data', () => {
        const jsonObject = {
            puuid: validPuuid,
            profileIconId: 1433,
            summonerLevel: 351,
        };

        let result = Validators.TFT_SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

});
