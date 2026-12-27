import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid Clash PlayerDTO - Validate using validator', () => {

	test('Using JSON object without optional fields is valid', () => {
		const jsonObject = {
			puuid: validPuuid,
			position: 'TOP',
			role: 'MEMBER',
		};

		let result: any = Validators.Clash_PlayerValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using interface version with teamId, is valid', () => {
		const intBySpecificVersion: Interfaces.IClash_PlayerDTO_v1 = {
			puuid: validPuuid,
			teamId: 'team-1',
			position: 'JUNGLE',
			role: 'CAPTAIN',
		};

		let result: any = Validators.Clash_PlayerValidator.validate(intBySpecificVersion);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid Clash PlayerDTO - Validate using validator', () => {

	test('Using a too-short puuid, invalid data', () => {
		const jsonObject = {
			puuid: 'tooShort',
			position: 'TOP',
			role: 'MEMBER',
		};

		let result = Validators.Clash_PlayerValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('Must be 78 characters long');
	});

	test('Using a missing puuid, invalid data', () => {
		const jsonObject = {
			position: 'TOP',
			role: 'MEMBER',
		};

		let result = Validators.Clash_PlayerValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('puuid is required');
	});

	test('Using a puuid typed as a number, invalid data', () => {
		const jsonObject = {
			puuid: 123456,
			position: 'TOP',
			role: 'MEMBER',
		};

		let result = Validators.Clash_PlayerValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('not a string');
	});

});

describe('Has a valid Clash TournamentPhaseDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			id: 1,
			registrationTime: BigInt(1700000000000),
			startTime: BigInt(1700003600000),
			cancelled: false,
		};

		let result: any = Validators.Clash_TournamentPhaseValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid Clash TournamentPhaseDTO - Validate using validator', () => {

	test('Using a number instead of bigint, invalid data', () => {
		const jsonObject = {
			id: 1,
			registrationTime: 1700000000000,
			startTime: BigInt(1700003600000),
			cancelled: false,
		};

		let result = Validators.Clash_TournamentPhaseValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid Clash TeamDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			id: 'team-1',
			tournamentId: 1,
			name: 'The Best Team',
			iconId: 1,
			tier: 1,
			captain: 'summoner-id',
			abbreviation: 'TBT',
			players: [
				{
					puuid: validPuuid,
					position: 'TOP',
					role: 'MEMBER',
				},
			],
		};

		let result: any = Validators.Clash_TeamValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid Clash TeamDTO - Validate using validator', () => {

	test('Using an invalid player, invalid data', () => {
		const jsonObject = {
			id: 'team-1',
			tournamentId: 1,
			name: 'The Best Team',
			iconId: 1,
			tier: 1,
			captain: 'summoner-id',
			abbreviation: 'TBT',
			players: [
				{
					puuid: 'tooShort',
					position: 'TOP',
					role: 'MEMBER',
				},
			],
		};

		let result = Validators.Clash_TeamValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid Clash TournamentDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			id: 1,
			themeId: 1,
			nameKey: 'tournament.name',
			nameKeySecondary: 'tournament.name.secondary',
			schedule: [
				{
					id: 1,
					registrationTime: BigInt(1700000000000),
					startTime: BigInt(1700003600000),
					cancelled: false,
				},
			],
		};

		let result: any = Validators.Clash_TournamentValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid Clash TournamentDTO - Validate using validator', () => {

	test('Using an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			id: 1,
			themeId: 1,
			nameKey: 'tournament.name',
			nameKeySecondary: 'tournament.name.secondary',
			schedule: [],
			unknownField: 'nope',
		};

		let result = Validators.Clash_TournamentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
