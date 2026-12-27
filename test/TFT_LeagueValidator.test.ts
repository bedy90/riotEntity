import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid TFT_League MiniSeriesDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			losses: 1,
			progress: 'WLWL',
			target: 3,
			wins: 2,
		};

		let result: any = Validators.TFT_LeagueMiniSeriesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_League LeagueEntryDTO - Validate using validator', () => {

	test('Using JSON object with rated fields is valid', () => {
		const jsonObject = {
			leagueId: 'league-id',
			puuid: validPuuid,
			queueType: 'RANKED_TFT_TURBO',
			tier: 'GOLD',
			rank: 'II',
			leaguePoints: 50,
			wins: 10,
			losses: 5,
			hotStreak: false,
			veteran: false,
			freshBlood: true,
			inactive: false,
			ratedTier: 'ORANGE',
			ratedRating: '1200',
		};

		let result: any = Validators.TFT_LeagueEntryValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using interface version, is valid', () => {
		const intBySpecificVersion: Interfaces.ITFT_LeagueEntryDTO_v1 = {
			leagueId: 'league-id',
			puuid: validPuuid,
			queueType: 'RANKED_TFT_TURBO',
			tier: 'GOLD',
			rank: 'II',
			leaguePoints: 50,
			wins: 10,
			losses: 5,
			hotStreak: false,
			veteran: false,
			freshBlood: true,
			inactive: false,
			ratedTier: 'ORANGE',
			ratedRating: '1200',
		};

		let result: any = Validators.TFT_LeagueEntryValidator.validate(intBySpecificVersion);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_League LeagueEntryDTO - Validate using validator', () => {

	test('Using a missing puuid, invalid data', () => {
		const jsonObject = {
			leagueId: 'league-id',
			queueType: 'RANKED_TFT_TURBO',
			tier: 'GOLD',
			rank: 'II',
			leaguePoints: 50,
			wins: 10,
			losses: 5,
			hotStreak: false,
			veteran: false,
			freshBlood: true,
			inactive: false,
			ratedTier: 'ORANGE',
			ratedRating: '1200',
		};

		let result = Validators.TFT_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('puuid is required');
	});

	test('Using a missing ratedTier, invalid data', () => {
		const jsonObject = {
			leagueId: 'league-id',
			puuid: validPuuid,
			queueType: 'RANKED_TFT_TURBO',
			tier: 'GOLD',
			rank: 'II',
			leaguePoints: 50,
			wins: 10,
			losses: 5,
			hotStreak: false,
			veteran: false,
			freshBlood: true,
			inactive: false,
			ratedRating: '1200',
		};

		let result = Validators.TFT_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a puuid typed as a number, invalid data', () => {
		const jsonObject: any = {
			leagueId: 'league-id',
			puuid: 123456,
			queueType: 'RANKED_TFT_TURBO',
			tier: 'GOLD',
			rank: 'II',
			leaguePoints: 50,
			wins: 10,
			losses: 5,
			hotStreak: false,
			veteran: false,
			freshBlood: true,
			inactive: false,
			ratedTier: 'ORANGE',
			ratedRating: '1200',
		};

		let result = Validators.TFT_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('not a string');
	});

	test('Using a summonerId typed as a number, invalid data', () => {
		const jsonObject: any = {
			leagueId: 'league-id',
			puuid: validPuuid,
			summonerId: 123456,
			queueType: 'RANKED_TFT_TURBO',
			tier: 'GOLD',
			rank: 'II',
			leaguePoints: 50,
			wins: 10,
			losses: 5,
			hotStreak: false,
			veteran: false,
			freshBlood: true,
			inactive: false,
			ratedTier: 'ORANGE',
			ratedRating: '1200',
		};

		let result = Validators.TFT_LeagueEntryValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('not a string');
	});

});

describe('Has a valid TFT_League LeagueItemDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			freshBlood: true,
			wins: 10,
			miniSeries: {
				losses: 1,
				progress: 'WLW',
				target: 3,
				wins: 2,
			},
			inactive: false,
			veteran: false,
			hotStreak: false,
			rank: 'II',
			leaguePoints: 50,
			losses: 5,
			summonerId: 'summoner-id',
		};

		let result: any = Validators.TFT_LeagueItemValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_League LeagueItemDTO - Validate using validator', () => {

	test('Using a missing miniSeries, invalid data', () => {
		const jsonObject = {
			freshBlood: true,
			wins: 10,
			inactive: false,
			veteran: false,
			hotStreak: false,
			rank: 'II',
			leaguePoints: 50,
			losses: 5,
			summonerId: 'summoner-id',
		};

		let result = Validators.TFT_LeagueItemValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_League LeagueListDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			leagueId: 'league-id',
			tier: 'GOLD',
			name: 'Gold League',
			queue: 'RANKED_TFT_TURBO',
			entries: [
				{
					freshBlood: true,
					wins: 10,
					miniSeries: {
						losses: 1,
						progress: 'WLW',
						target: 3,
						wins: 2,
					},
					inactive: false,
					veteran: false,
					hotStreak: false,
					rank: 'II',
					leaguePoints: 50,
					losses: 5,
					summonerId: 'summoner-id',
				},
			],
		};

		let result: any = Validators.TFT_LeagueListValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_League LeagueListDTO - Validate using validator', () => {

	test('Using an invalid entry, invalid data', () => {
		const jsonObject = {
			leagueId: 'league-id',
			tier: 'GOLD',
			name: 'Gold League',
			queue: 'RANKED_TFT_TURBO',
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
					summonerId: 'summoner-id',
				},
			],
		};

		let result = Validators.TFT_LeagueListValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
