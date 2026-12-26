import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid ActiveShardDTO - Validate using validator', () => {

    test('Using JSON object is valid', () => {
        const jsonObject = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            game: 'val',
            activeShard: 'na',
        };

        let result: any = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using interface version, is valid', () => {
        const intBySpecificVersion: Interfaces.IActiveShardDTO_v1 = {
            puuid: 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg',
            game: 'lor',
            activeShard: 'na',
        };

        let result: any = Validators.ActiveShardValidator.validate(intBySpecificVersion);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid ActiveShardDTO - Validate using validator', () => {

    test('Using a another JSON Object struct, invalid data', () => {
        const jsonObject = {
            id: 'abc',
        };

        let result = Validators.ActiveShardValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using an incomplete JSON Object, invalid data', () => {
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

    test('Using a puuid typed as a number, invalid data (regression for the former number/string bug)', () => {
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

    test('Using game/activeShard typed as a number, invalid data', () => {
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
