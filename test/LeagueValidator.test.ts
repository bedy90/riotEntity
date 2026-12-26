import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid MiniSeriesDTO - Validate using validator', () => {

    test('Using JSON object is valid', () => {
        const jsonObject = {
            losses: 1,
            progress: 'WLWL',
            target: 3,
            wins: 2,
        };

        let result: any = Validators.MiniSeriesValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using interface version, is valid', () => {
        const intBySpecificVersion: Interfaces.IMiniSeriesDTO_v4 = {
            losses: 0,
            progress: 'WWW',
            target: 3,
            wins: 3,
        };

        let result: any = Validators.MiniSeriesValidator.validate(intBySpecificVersion);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid MiniSeriesDTO - Validate using validator', () => {

    test('Using a negative value, invalid data', () => {
        const jsonObject = {
            losses: -1,
            progress: 'WLWL',
            target: 3,
            wins: 2,
        };

        let result = Validators.MiniSeriesValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

});

describe('Has a valid LeagueEntryDTO - Validate using validator', () => {

    test('Using JSON object without optional fields is valid', () => {
        const jsonObject = {
            leagueId: 'league-id',
            puuid: validPuuid,
            queueType: 'RANKED_SOLO_5x5',
            tier: 'GOLD',
            rank: 'II',
            leaguePoints: 50,
            wins: 10,
            losses: 5,
            hotStreak: false,
            veteran: false,
            freshBlood: true,
            inactive: false,
        };

        let result: any = Validators.LeagueEntryValidator.validate(jsonObject);

        if (!result.success) {
            console.log(result.error);
        }

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using interface version with miniSeries, is valid', () => {
        const intBySpecificVersion: Interfaces.ILeagueEntryDTO_v4 = {
            leagueId: 'league-id',
            puuid: validPuuid,
            queueType: 'RANKED_SOLO_5x5',
            tier: 'GOLD',
            rank: 'II',
            leaguePoints: 50,
            wins: 10,
            losses: 5,
            hotStreak: false,
            veteran: false,
            freshBlood: true,
            inactive: false,
            miniSeries: {
                losses: 1,
                progress: 'WLW',
                target: 3,
                wins: 2,
            },
        };

        let result: any = Validators.LeagueEntryValidator.validate(intBySpecificVersion);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid LeagueEntryDTO - Validate using validator', () => {

    test('Using a missing puuid, invalid data', () => {
        const jsonObject = {
            leagueId: 'league-id',
            queueType: 'RANKED_SOLO_5x5',
            tier: 'GOLD',
            rank: 'II',
            leaguePoints: 50,
            wins: 10,
            losses: 5,
            hotStreak: false,
            veteran: false,
            freshBlood: true,
            inactive: false,
        };

        let result = Validators.LeagueEntryValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('puuid is required');
    });

    test('Using a puuid typed as a number, invalid data', () => {
        const jsonObject: any = {
            leagueId: 'league-id',
            queueType: 'RANKED_SOLO_5x5',
            tier: 'GOLD',
            rank: 'II',
            leaguePoints: 50,
            wins: 10,
            losses: 5,
            hotStreak: false,
            veteran: false,
            freshBlood: true,
            inactive: false,
            puuid: 123456,
        };

        let result = Validators.LeagueEntryValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('not a string');
    });

    test('Using a summonerId typed as a number, invalid data', () => {
        const jsonObject: any = {
            leagueId: 'league-id',
            queueType: 'RANKED_SOLO_5x5',
            tier: 'GOLD',
            rank: 'II',
            leaguePoints: 50,
            wins: 10,
            losses: 5,
            hotStreak: false,
            veteran: false,
            freshBlood: true,
            inactive: false,
            puuid: validPuuid,
            summonerId: 123456,
        };

        let result = Validators.LeagueEntryValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('not a string');
    });

});

describe('Has a valid LeagueItemDTO - Validate using validator', () => {

    test('Using JSON object is valid', () => {
        const jsonObject = {
            freshBlood: true,
            wins: 10,
            inactive: false,
            veteran: false,
            hotStreak: false,
            rank: 'II',
            leaguePoints: 50,
            losses: 5,
            puuid: validPuuid,
        };

        let result: any = Validators.LeagueItemValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid LeagueItemDTO - Validate using validator', () => {

    test('Using a too-short puuid, invalid data', () => {
        const jsonObject = {
            freshBlood: true,
            wins: 10,
            inactive: false,
            veteran: false,
            hotStreak: false,
            rank: 'II',
            leaguePoints: 50,
            losses: 5,
            puuid: 'tooShort',
        };

        let result = Validators.LeagueItemValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('Must be 78 characters long');
    });

    test('Using a puuid typed as a number, invalid data', () => {
        const jsonObject: any = {
            freshBlood: true,
            wins: 10,
            inactive: false,
            veteran: false,
            hotStreak: false,
            rank: 'II',
            leaguePoints: 50,
            losses: 5,
            puuid: 123456,
        };

        let result = Validators.LeagueItemValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('not a string');
    });

    test('Using a missing puuid, invalid data', () => {
        const jsonObject: any = {
            freshBlood: true,
            wins: 10,
            inactive: false,
            veteran: false,
            hotStreak: false,
            rank: 'II',
            leaguePoints: 50,
            losses: 5,
        };

        let result = Validators.LeagueItemValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('puuid is required');
    });

});

describe('Has a valid LeagueListDTO - Validate using validator', () => {

    test('Using JSON object is valid', () => {
        const jsonObject = {
            leagueId: 'league-id',
            tier: 'GOLD',
            name: 'Gold League',
            queue: 'RANKED_SOLO_5x5',
            entries: [
                {
                    freshBlood: true,
                    wins: 10,
                    inactive: false,
                    veteran: false,
                    hotStreak: false,
                    rank: 'II',
                    leaguePoints: 50,
                    losses: 5,
                    puuid: validPuuid,
                },
            ],
        };

        let result: any = Validators.LeagueListValidator.validate(jsonObject);

        if (!result.success) {
            console.log(result.error);
        }

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid LeagueListDTO - Validate using validator', () => {

    test('Using an invalid entry, invalid data', () => {
        const jsonObject = {
            leagueId: 'league-id',
            tier: 'GOLD',
            name: 'Gold League',
            queue: 'RANKED_SOLO_5x5',
            entries: [
                {
                    freshBlood: true,
                    wins: 10,
                    inactive: false,
                    veteran: false,
                    hotStreak: false,
                    rank: 'II',
                    leaguePoints: 50,
                    losses: 5,
                    puuid: 'tooShort',
                },
            ],
        };

        let result = Validators.LeagueListValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

});
