import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

const validCompanion: Interfaces.ITFT_CompanionDTO_v1 = {
	content_ID: 'content-id',
	item_ID: 1,
	skin_ID: 0,
	species: 'Chibi',
};

const validTrait: Interfaces.ITFT_TraitDTO_v1 = {
	name: 'Set10_Vanguard',
	num_units: 3,
	style: 2,
	tier_current: 1,
	tier_total: 4,
};

const validUnit: Interfaces.ITFT_UnitDTO_v1 = {
	items: [1, 2],
	character_id: 'TFT10_Ahri',
	chosen: '',
	name: '',
	rarity: 2,
	tier: 2,
};

describe('Has a valid TFT_Match CompanionDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		let result: any = Validators.TFT_CompanionValidator.validate(validCompanion);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Match TraitDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		let result: any = Validators.TFT_TraitValidator.validate(validTrait);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Match UnitDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		let result: any = Validators.TFT_UnitValidator.validate(validUnit);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Match ParticipantDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_ParticipantDTO_v1 = {
			companion: validCompanion,
			gold_left: 3,
			last_round: 25,
			level: 8,
			placement: 1,
			players_eliminated: 2,
			puuid: validPuuid,
			time_eliminated: 1800,
			total_damage_to_players: 120,
			traits: [validTrait],
			units: [validUnit],
		};

		let result: any = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match ParticipantDTO - Validate using validator', () => {

	test('Using a too-short puuid, invalid data', () => {
		const jsonObject = {
			companion: validCompanion,
			gold_left: 3,
			last_round: 25,
			level: 8,
			placement: 1,
			players_eliminated: 2,
			puuid: 'tooShort',
			time_eliminated: 1800,
			total_damage_to_players: 120,
			traits: [validTrait],
			units: [validUnit],
		};

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a puuid typed as a number, invalid data', () => {
		const jsonObject = {
			companion: validCompanion,
			gold_left: 3,
			last_round: 25,
			level: 8,
			placement: 1,
			players_eliminated: 2,
			puuid: 123456,
			time_eliminated: 1800,
			total_damage_to_players: 120,
			traits: [validTrait],
			units: [validUnit],
		};

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('not a string');
	});

	test('Using a missing puuid, invalid data', () => {
		const jsonObject = {
			companion: validCompanion,
			gold_left: 3,
			last_round: 25,
			level: 8,
			placement: 1,
			players_eliminated: 2,
			time_eliminated: 1800,
			total_damage_to_players: 120,
			traits: [validTrait],
			units: [validUnit],
		};

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('puuid is required');
	});

});

describe('Has a valid TFT_Match MetadataDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_MetadataDTO_v1 = {
			dataVersion: '5',
			matchId: 'NA1_1234567890',
			participants: [validPuuid],
		};

		let result: any = Validators.TFT_MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Match MatchDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_MatchDTO_v1 = {
			metadata: {
				dataVersion: '5',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: {
				game_datetime: 1700000000000,
				game_length: 1800,
				game_variation: '',
				game_version: 'Version 14.1',
				participants: [
					{
						companion: validCompanion,
						gold_left: 3,
						last_round: 25,
						level: 8,
						placement: 1,
						players_eliminated: 2,
						puuid: validPuuid,
						time_eliminated: 1800,
						total_damage_to_players: 120,
						traits: [validTrait],
						units: [validUnit],
					},
				],
				queueId: 1090,
				tft_set_number: 10,
			},
		};

		let result: any = Validators.TFT_MatchValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Match InfoDTO - Validate using validator directly', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_InfoDTO_v1 = {
			game_datetime: 1700000000000,
			game_length: 1800,
			game_variation: '',
			game_version: 'Version 14.1',
			participants: [
				{
					companion: validCompanion,
					gold_left: 3,
					last_round: 25,
					level: 8,
					placement: 1,
					players_eliminated: 2,
					puuid: validPuuid,
					time_eliminated: 1800,
					total_damage_to_players: 120,
					traits: [validTrait],
					units: [validUnit],
				},
			],
			queueId: 1090,
			tft_set_number: 10,
		};

		let result: any = Validators.TFT_InfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match MatchDTO - Validate using validator', () => {

	test('Using an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			metadata: {
				dataVersion: '5',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: {
				game_datetime: 1700000000000,
				game_length: 1800,
				game_variation: '',
				game_version: 'Version 14.1',
				participants: [],
				queueId: 1090,
				tft_set_number: 10,
			},
			unknownField: 'nope',
		};

		let result = Validators.TFT_MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
