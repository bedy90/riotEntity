import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid MiniSeriesDTO - Validate using validator', () => {

    test('Using an untyped JSON object is valid', () => {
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

    test('Using a typed JSON object is valid', () => {
        const jsonObject: Interfaces.IMiniSeriesDTO_v4 = {
            losses: 1,
            progress: 'WLWL',
            target: 3,
            wins: 2,
        };

        let result: any = Validators.MiniSeriesValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid MiniSeriesDTO - Validate using validator', () => {

    test('Using an untyped JSON object with a negative value, invalid data', () => {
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

    test('Using an untyped JSON object without optional fields is valid', () => {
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

    test('Using a typed JSON object without optional fields, is valid', () => {
        const jsonObject: Interfaces.ILeagueEntryDTO_v4 = {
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

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using a typed JSON object with the miniSeries sub-entity, is valid', () => {
        const jsonObject: Interfaces.ILeagueEntryDTO_v4 = {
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

        let result: any = Validators.LeagueEntryValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid LeagueEntryDTO - Validate using validator', () => {

    test('Using an untyped JSON object missing puuid, invalid data', () => {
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

    // 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
    // `.length(78)` refinement, not the static type, that rejects it.
    test('Using a typed JSON object with a too-short puuid, invalid data', () => {
        const jsonObject: Interfaces.ILeagueEntryDTO_v4 = {
            leagueId: 'league-id',
            puuid: 'tooShort',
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
        expect(result.error?.message).toContain('Must be 78 characters long');
    });

    test('Using an untyped JSON object with puuid typed as a number, invalid data', () => {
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

    test('Using an untyped JSON object with summonerId typed as a number, invalid data', () => {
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

    test('Using an untyped JSON object is valid', () => {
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

    test('Using a typed JSON object is valid', () => {
        const jsonObject: Interfaces.ILeagueItemDTO_v4 = {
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

    // 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
    // `.length(78)` refinement, not the static type, that rejects it.
    test('Using a typed JSON object with a too-short puuid, invalid data', () => {
        const jsonObject: Interfaces.ILeagueItemDTO_v4 = {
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

    test('Using an untyped JSON object with puuid typed as a number, invalid data', () => {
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

    test('Using an untyped JSON object missing puuid, invalid data', () => {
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

    test('Using an untyped JSON object is valid', () => {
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

    test('Using a typed JSON object (with a nested entry sub-entity), is valid', () => {
        const jsonObject: Interfaces.ILeagueListDTO_v4 = {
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

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid LeagueListDTO - Validate using validator', () => {

    // The nested entry's puuid is still a valid TS string ('tooShort'), so the whole LeagueListDTO
    // fixture can be typed - it's the nested entry's Zod `.length(78)` refinement that rejects it.
    test('Using a typed JSON object with an invalid nested entry sub-entity, invalid data', () => {
        const jsonObject: Interfaces.ILeagueListDTO_v4 = {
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
