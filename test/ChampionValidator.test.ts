import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid ChampionInfo - Validate using validator', () => {

    test('Using an untyped JSON object, is valid', () => {
        const jsonObject = {
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result: any = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using a typed JSON object, is valid', () => {
        const jsonObject: Interfaces.IChampionInfo_v3 = {
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result: any = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using a typed JSON object with legacy maxNewPlayerLevel field (removed from current API, still accepted for backward compatibility), is valid', () => {
        const jsonObject: Interfaces.IChampionInfo_v3 = {
            maxNewPlayerLevel: 10,
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result: any = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid ChampionInfo - Validate using validator', () => {

    test('Using an untyped JSON object missing a required field, invalid data', () => {
        const jsonObject = {
            newplayer: [1, 2, 3],
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using an untyped JSON object with a wrong type for legacy maxNewPlayerLevel field, invalid data', () => {
        const jsonObject = {
            maxNewPlayerLevel: '10',
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    // 10.5 is a valid TS `number` (the interface can't express "integer only"), so this fixture
    // can be typed - it is Zod's `.int()` refinement, not the static type, that rejects it.
    test('Using a typed JSON object with a non-integer value for legacy maxNewPlayerLevel field, invalid data', () => {
        const jsonObject: Interfaces.IChampionInfo_v3 = {
            maxNewPlayerLevel: 10.5,
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
        const jsonObject = {
            newplayer: [1, 2, 3],
            sr: [4, 5, 6],
            extra: 'not allowed',
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

});
