import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid ChampionInfo - Validate using validator', () => {

    test('Using JSON object is valid', () => {
        const jsonObject = {
            maxNewPlayerLevel: 10,
            freeChampionIdsForNewPlayers: [1, 2, 3],
            freeChampionIds: [4, 5, 6],
        };

        let result: any = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using interface version, is valid', () => {
        const intBySpecificVersion: Interfaces.IChampionInfo_v3 = {
            maxNewPlayerLevel: 10,
            freeChampionIdsForNewPlayers: [1, 2, 3],
            freeChampionIds: [],
        };

        let result: any = Validators.ChampionInfoValidator.validate(intBySpecificVersion);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid ChampionInfo - Validate using validator', () => {

    test('Using an incomplete JSON Object, invalid data', () => {
        const jsonObject = {
            maxNewPlayerLevel: 10,
            freeChampionIdsForNewPlayers: [1, 2, 3],
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using a wrong type, invalid data', () => {
        const jsonObject = {
            maxNewPlayerLevel: '10',
            freeChampionIdsForNewPlayers: [1, 2, 3],
            freeChampionIds: [4, 5, 6],
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using a non-integer number, invalid data', () => {
        const jsonObject = {
            maxNewPlayerLevel: 10.5,
            freeChampionIdsForNewPlayers: [1, 2, 3],
            freeChampionIds: [4, 5, 6],
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using an unknown extra field, invalid data (strict)', () => {
        const jsonObject = {
            maxNewPlayerLevel: 10,
            freeChampionIdsForNewPlayers: [1, 2, 3],
            freeChampionIds: [4, 5, 6],
            extra: 'not allowed',
        };

        let result = Validators.ChampionInfoValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

});
