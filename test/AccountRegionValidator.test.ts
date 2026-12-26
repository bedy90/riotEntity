import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid AccountRegionDTO - Validate using validator', () => {

    test('Using JSON object is valid', () => {
        const jsonObject = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            gameName: 'gameName',
            region: 'NA',
        };

        let result: any = Validators.AccountRegionValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using interface version, is valid', () => {
        const intBySpecificVersion: Interfaces.IAccountRegionDTO_v1 = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            gameName: 'gameName',
            region: 'NA',
        };

        let result: any = Validators.AccountRegionValidator.validate(intBySpecificVersion);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid AccountRegionDTO - Validate using validator', () => {

    test('Using a another JSON Object struct, invalid data', () => {
        const jsonObject = {
            id: 'abc',
        };

        let result = Validators.AccountRegionValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using an incomplete JSON Object, invalid data', () => {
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

    test('Using an invalid puuid length, invalid data', () => {
        const jsonObject = {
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

});
