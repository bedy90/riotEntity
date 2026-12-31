import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid ApexPlayerInfoDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			puuid: validPuuid,
			value: 123456.78,
			position: 1,
		};

		let result: any = Validators.LOL_ApexPlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ILOL_ApexPlayerInfoDTO_v1 = {
			puuid: validPuuid,
			value: 123456.78,
			position: 1,
		};

		let result: any = Validators.LOL_ApexPlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ApexPlayerInfoDTO - Validate using validator', () => {

	// 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
	// `.length(78)` refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: Interfaces.ILOL_ApexPlayerInfoDTO_v1 = {
			puuid: 'tooShort',
			value: 123456.78,
			position: 1,
		};

		let result = Validators.LOL_ApexPlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with puuid typed as a number, invalid data', () => {
		const jsonObject: any = {
			puuid: 123456,
			value: 123456.78,
			position: 1,
		};

		let result = Validators.LOL_ApexPlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('not a string');
	});

	test('Using an untyped JSON object missing puuid, invalid data', () => {
		const jsonObject: any = {
			value: 123456.78,
			position: 1,
		};

		let result = Validators.LOL_ApexPlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('puuid is required');
	});

});

describe('Has a valid ChallengeConfigInfoDTO - Validate using validator', () => {

	test('Using an untyped JSON object (shape of real deserialized JSON) is valid', () => {
		const jsonObject = {
			id: 1,
			localizedNames: {
				en_US: { name: 'Challenge Name', description: 'Challenge Description' },
			},
			state: 2,
			tracking: 1,
			startTimestamp: 1700000000000,
			endTimestamp: 1700003600000,
			leaderboard: true,
			thresholds: { IRON: 0, BRONZE: 10 },
		};

		let result: any = Validators.LOL_ChallengeConfigInfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ILOL_ChallengeConfigInfoDTO_v1 = {
			id: 1,
			localizedNames: {
				en_US: { name: 'Challenge Name', description: 'Challenge Description' },
			},
			state: 2,
			tracking: 1,
			startTimestamp: 1700000000000,
			endTimestamp: 1700003600000,
			leaderboard: true,
			thresholds: { IRON: 0, BRONZE: 10 },
		};

		let result: any = Validators.LOL_ChallengeConfigInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ChallengeConfigInfoDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a real JS Map instance instead of a plain object, invalid data', () => {
		const jsonObject = {
			id: 1,
			localizedNames: new Map([['en_US', { name: 'Challenge Name' }]]),
			state: 2,
			tracking: 1,
			startTimestamp: 1700000000000,
			endTimestamp: 1700003600000,
			leaderboard: true,
			thresholds: { IRON: 0 },
		};

		let result = Validators.LOL_ChallengeConfigInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

const validChallengeInfo: Interfaces.ILOL_ChallengeInfoDTO_v1 = {
	percentile: 0.006,
	playersInLevel: 12345,
	achievedTime: 1706668297146,
	value: 14165,
	challengeId: 0,
	level: 'DIAMOND',
	position: 1,
};

const validChallengePoint: Interfaces.ILOL_ChallengePointDTO_v1 = {
	level: 'IRON',
	current: 100,
	max: 1000,
	precentile: 0.5,
};

const validPlayerClientPreferences: Interfaces.ILOL_PlayerClientPreferencesDTO_v1 = {
	bannerAccent: '2',
	title: '',
	challengeIds: ['600006', '302105', '2023018'],
	crestBorder: '1',
	prestigeCrestBorderLevel: 500,
};

describe('Has a valid ChallengeInfoDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			percentile: 0.006,
			playersInLevel: 12345,
			achievedTime: 1706668297146,
			value: 14165,
			challengeId: 0,
			level: 'DIAMOND',
			position: 1,
		};

		let result: any = Validators.LOL_ChallengeInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		let result: any = Validators.LOL_ChallengeInfoValidator.validate(validChallengeInfo);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ChallengeInfoDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			percentile: 0.006,
			achievedTime: 1706668297146,
			value: 14165,
			challengeId: 0,
			level: 'DIAMOND',
			position: 1,
		};

		let result = Validators.LOL_ChallengeInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	// 12345.5 is still a valid TS `number`, so this fixture can be typed - it's Zod's `.int()`
	// refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a non-integer playersInLevel, invalid data', () => {
		const jsonObject: Interfaces.ILOL_ChallengeInfoDTO_v1 = {
			...validChallengeInfo,
			playersInLevel: 12345.5,
		};

		let result = Validators.LOL_ChallengeInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid ChallengePointDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			level: 'IRON',
			current: 100,
			max: 1000,
			precentile: 0.5,
		};

		let result: any = Validators.LOL_ChallengePointValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		let result: any = Validators.LOL_ChallengePointValidator.validate(validChallengePoint);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ChallengePointDTO - Validate using validator', () => {

	test('Using an untyped JSON object with the correctly-spelled "percentile" key, invalid data (Riot uses "precentile")', () => {
		const jsonObject = {
			level: 'IRON',
			current: 100,
			max: 1000,
			percentile: 0.5,
		};

		let result = Validators.LOL_ChallengePointValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid PlayerClientPreferencesDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			bannerAccent: '2',
			title: '',
			challengeIds: ['600006', '302105', '2023018'],
			crestBorder: '1',
			prestigeCrestBorderLevel: 500,
		};

		let result: any = Validators.LOL_PlayerClientPreferencesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		let result: any = Validators.LOL_PlayerClientPreferencesValidator.validate(validPlayerClientPreferences);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PlayerClientPreferencesDTO - Validate using validator', () => {

	// 500.5 is still a valid TS `number`, so this fixture can be typed - it's Zod's `.int()`
	// refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a non-integer prestigeCrestBorderLevel, invalid data', () => {
		const jsonObject: Interfaces.ILOL_PlayerClientPreferencesDTO_v1 = {
			...validPlayerClientPreferences,
			prestigeCrestBorderLevel: 500.5,
		};

		let result = Validators.LOL_PlayerClientPreferencesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			...validPlayerClientPreferences,
			unknownField: 'nope',
		};

		let result = Validators.LOL_PlayerClientPreferencesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid PlayerInfoDTO - Validate using validator', () => {

	test('Using an untyped JSON object (with nested sub-entities) is valid', () => {
		const jsonObject = {
			challenges: [validChallengeInfo],
			preferences: validPlayerClientPreferences,
			totalPoints: validChallengePoint,
			categoryPoints: { TEAMWORK: validChallengePoint },
		};

		let result: any = Validators.LOL_PlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with nested sub-entities), is valid', () => {
		const jsonObject: Interfaces.ILOL_PlayerInfoDTO_v1 = {
			challenges: [validChallengeInfo],
			preferences: validPlayerClientPreferences,
			totalPoints: validChallengePoint,
			categoryPoints: { TEAMWORK: validChallengePoint },
		};

		let result: any = Validators.LOL_PlayerInfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PlayerInfoDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a real JS Map instance for categoryPoints instead of a plain object, invalid data', () => {
		const jsonObject = {
			challenges: [validChallengeInfo],
			preferences: validPlayerClientPreferences,
			totalPoints: validChallengePoint,
			categoryPoints: new Map([['TEAMWORK', validChallengePoint]]),
		};

		let result = Validators.LOL_PlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			challenges: [validChallengeInfo],
			preferences: validPlayerClientPreferences,
			totalPoints: validChallengePoint,
			categoryPoints: { TEAMWORK: validChallengePoint },
			unknownField: 'nope',
		};

		let result = Validators.LOL_PlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
