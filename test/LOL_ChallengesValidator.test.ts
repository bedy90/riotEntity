import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid ApexPlayerInfoDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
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

	test('Using a too-short puuid, invalid data', () => {
		const jsonObject = {
			puuid: 'tooShort',
			value: 123456.78,
			position: 1,
		};

		let result = Validators.LOL_ApexPlayerInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a puuid typed as a number, invalid data', () => {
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

	test('Using a missing puuid, invalid data', () => {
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

	test('Using a plain JS object (shape of real deserialized JSON) is valid', () => {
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

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ChallengeConfigInfoDTO - Validate using validator', () => {

	test('Using a real JS Map instance instead of a plain object, invalid data', () => {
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
