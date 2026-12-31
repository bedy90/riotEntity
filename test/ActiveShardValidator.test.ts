import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid ActiveShardDTO - Validate using validator', () => {

    test('Using an untyped JSON object, is valid', () => {
        const jsonObject = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            game: 'val',
            activeShard: 'na',
        };

        let result: any = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using a typed JSON object, is valid', () => {
        const jsonObject: Interfaces.IActiveShardDTO_v1 = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            game: 'lor',
            activeShard: 'na',
        };

        let result: any = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid ActiveShardDTO - Validate using validator', () => {

    test('Using an untyped JSON object with wrong struct, invalid data', () => {
        const jsonObject = {
            id: 'abc',
        };

        let result = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using an untyped JSON object missing a required field, invalid data', () => {
        const jsonObject = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            game: 'val',
        };

        let result = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('activeShard is required');
    });

    // 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
    // `.length(78)` refinement, not the static type, that rejects it.
    test('Using a typed JSON object with a too-short puuid, invalid data (regression for the former number/string bug)', () => {
        const jsonObject: Interfaces.IActiveShardDTO_v1 = {
            puuid: 'tooShort',
            game: 'val',
            activeShard: 'na',
        };

        let result = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('Must be 78 characters long');
    });

    test('Using an untyped JSON object with puuid as a number, invalid data', () => {
        const jsonObject = {
            puuid: 123456,
            game: 'val',
            activeShard: 'na',
        };

        let result = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('not a string');
    });

    test('Using an untyped JSON object with game/activeShard as a number, invalid data', () => {
        const wrongGame = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            game: 123,
            activeShard: 'na',
        };

        let result = Validators.ActiveShardValidator.validate(wrongGame);

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not a string');

        const wrongActiveShard = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            game: 'val',
            activeShard: 123,
        };

        result = Validators.ActiveShardValidator.validate(wrongActiveShard);

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not a string');
    });

});
