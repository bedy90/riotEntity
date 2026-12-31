import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid AccountRegionDTO - Validate using validator', () => {

    test('Using an untyped JSON object, is valid', () => {
        const jsonObject = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            gameName: 'gameName',
            region: 'NA',
        };

        let result: any = Validators.AccountRegionValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using a typed JSON object, is valid', () => {
        const jsonObject: Interfaces.IAccountRegionDTO_v1 = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            gameName: 'gameName',
            region: 'NA',
        };

        let result: any = Validators.AccountRegionValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid AccountRegionDTO - Validate using validator', () => {

    test('Using an untyped JSON object with wrong struct, invalid data', () => {
        const jsonObject = {
            id: 'abc',
        };

        let result = Validators.AccountRegionValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using an untyped JSON object missing a required field, invalid data', () => {
        const jsonObject = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            gameName: 'gameName',
        };

        let result = Validators.AccountRegionValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('region is required');
    });

    // 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
    // `.length(78)` refinement, not the static type, that rejects it.
    test('Using a typed JSON object with an invalid puuid length, invalid data', () => {
        const jsonObject: Interfaces.IAccountRegionDTO_v1 = {
            puuid: 'tooShort',
            gameName: 'gameName',
            region: 'NA',
        };

        let result = Validators.AccountRegionValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('Must be 78 characters long');
    });

    test('Using an untyped JSON object with puuid/gameName/region typed as a number, invalid data', () => {
        const wrongPuuid = {
            puuid: 123,
            gameName: 'gameName',
            region: 'NA',
        };

        let result = Validators.AccountRegionValidator.validate(wrongPuuid);

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not a string');

        const wrongGameName = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            gameName: 123,
            region: 'NA',
        };

        result = Validators.AccountRegionValidator.validate(wrongGameName);

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not a string');

        const wrongRegion = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            gameName: 'gameName',
            region: 123,
        };

        result = Validators.AccountRegionValidator.validate(wrongRegion);

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not a string');
    });

});
