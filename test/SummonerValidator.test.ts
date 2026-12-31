import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid SummonerDTO - Validate using Validators', () => {

    test('Using an untyped JSON object is valid', () => {
        const jsonObject = {
            puuid: "pDxMtQ0DTUoaxSu3WUz9itOTZphTc-9b9uTIrQXsQGFXxhgjjIIhyfY9NEaoZZGdKD-qgYbMPK42jg",
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n
        };

        let result: any = Validators.SummonerValidator.validate(jsonObject);

        if (!result.success) {
            console.log(result.error);
        }

        expect(result).not.toBeNull;
        expect(result.success).toBe(true);
    });

    test('Using a typed JSON object (union type), is valid', () => {
        const jsonObject: Interfaces.ISummonerDTO = {
            puuid: "pDxMtQ0DTUoaxSu3WUz9itOTZphTc-9b9uTIrQXsQGFXxhgjjIIhyfY9NEaoZZGdKD-qgYbMPK42jg",
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n
        };

        let result: any = Validators.SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull;
        expect(result.success).toBe(true);
    });

});

describe('Has a invalid SummonerDTO - Validate using Validators', () => {

    test('Using an untyped JSON object with a wrong interface shape (gameName/tagLine), invalid data', () => {
        const jsonObject = {
            gameName: 'gameName',
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            tagLine: 'tag',
        };

        let result = Validators.SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull;
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull;
    });

    test('Using an untyped JSON object with an obsolete accountId-based shape, invalid data', () => {
        const jsonObject = {
            accountId: "3FSDP47jnDNDlbshophTrGYKvVnGK-TGHCtSVDuP3noLPV8",
            profileIconId: 1433,
            summonerLevel: 351
        };

        let result = Validators.SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull;
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull;
    });

    test('Using an untyped JSON object with an unknown field and missing required fields, invalid data', () => {
        const jsonObject = {
            gameName: 'gameName',
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg'
        };

        let result = Validators.SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull;
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull;
    });

    // Both puuid values are still valid TS strings, so these fixtures can be typed - it's Zod's
    // `.length(78)` refinement, not the static type, that rejects them.
    test('Using a typed JSON object (union type) with an invalid puuid (too long / empty), invalid data', () => {
        const tooLongPuuid: Interfaces.ISummonerDTO = {
            puuid: "pDxMtQ0DTUoaxSu3WUz9itOTZphTc-9b9uTIrQXsQGFXxhgjjIIhyfY9NEaoZZGdKD-qgYbMPK42jg-qgYbMPK42jg",
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n
        };

        let result = Validators.SummonerValidator.validate(tooLongPuuid);

        expect(result).not.toBeNull;
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull;
        expect(result.error?.message).toContain('puuid : Must be 78 characters long');


        const emptyPuuid: Interfaces.ISummonerDTO = {
            puuid: "",
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n
        };

        result = Validators.SummonerValidator.validate(emptyPuuid);

        expect(result).toBeDefined();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull;
        expect(result.error?.message).toContain('puuid is required')
    });

    test('Using an untyped JSON object with puuid typed as a number, invalid data', () => {
        const jsonObject = {
            puuid: 123456,
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n
        };

        let result = Validators.SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull;
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull;
        expect(result.error?.message).toContain('not a string');
    });

    test('Using an untyped JSON object missing puuid, invalid data', () => {
        const jsonObject = {
            profileIconId: 1433,
            revisionDate: 1745890069000n,
            summonerLevel: 351n
        };

        let result = Validators.SummonerValidator.validate(jsonObject);

        expect(result).not.toBeNull;
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull;
        expect(result.error?.message).toContain('puuid is required');
    });

});
