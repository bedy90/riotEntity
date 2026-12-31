import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid LeagueExp MiniSeriesDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			losses: 1,
			progress: 'WLWL',
			target: 3,
			wins: 2,
		};

		let result: any = Validators.LeagueExp_MiniSeriesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ILeagueExp_MiniSeriesDTO_v4 = {
			losses: 1,
			progress: 'WLWL',
			target: 3,
			wins: 2,
		};

		let result: any = Validators.LeagueExp_MiniSeriesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid LeagueExp MiniSeriesDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a negative value, invalid data', () => {
		const jsonObject = {
			losses: -1,
			progress: 'WLWL',
			target: 3,
			wins: 2,
		};

		let result = Validators.LeagueExp_MiniSeriesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid LeagueExp LeagueEntryDTO - Validate using validator', () => {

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

		let result: any = Validators.LeagueExp_LeagueEntryValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object without optional fields, is valid', () => {
		const jsonObject: Interfaces.ILeagueExp_LeagueEntryDTO_v4 = {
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

		let result: any = Validators.LeagueExp_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object with the miniSeries sub-entity, is valid', () => {
		const jsonObject: Interfaces.ILeagueExp_LeagueEntryDTO_v4 = {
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

		let result: any = Validators.LeagueExp_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid LeagueExp LeagueEntryDTO - Validate using validator', () => {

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

		let result = Validators.LeagueExp_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('puuid is required');
	});

	// 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
	// `.length(78)` refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: Interfaces.ILeagueExp_LeagueEntryDTO_v4 = {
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

		let result = Validators.LeagueExp_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('Must be 78 characters long');
	});

});
