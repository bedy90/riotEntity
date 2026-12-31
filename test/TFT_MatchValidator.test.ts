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
	itemNames: ['TFT_Item_BlueBuff'],
	chosen: '',
	name: '',
	rarity: 2,
	tier: 2,
};

const validParticipant: Interfaces.ITFT_ParticipantDTO_v1 = {
	companion: validCompanion,
	gold_left: 3,
	last_round: 25,
	level: 8,
	placement: 1,
	players_eliminated: 2,
	puuid: validPuuid,
	riotIdGameName: 'Player',
	riotIdTagline: 'NA1',
	time_eliminated: 1800,
	total_damage_to_players: 120,
	traits: [validTrait],
	units: [validUnit],
	win: false,
};

describe('Has a valid TFT_Match CompanionDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = { ...validCompanion };

		let result: any = Validators.TFT_CompanionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		let result: any = Validators.TFT_CompanionValidator.validate(validCompanion);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match CompanionDTO - Validate using validator', () => {

	// 1.5 is still a valid TS `number`, so this fixture can be typed - it's Zod's `.int()`
	// refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a non-integer item_ID, invalid data', () => {
		const jsonObject: Interfaces.ITFT_CompanionDTO_v1 = { ...validCompanion, item_ID: 1.5 };

		let result = Validators.TFT_CompanionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject: any = { ...validCompanion };
		delete jsonObject.species;

		let result = Validators.TFT_CompanionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Match TraitDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = { ...validTrait };

		let result: any = Validators.TFT_TraitValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		let result: any = Validators.TFT_TraitValidator.validate(validTrait);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match TraitDTO - Validate using validator', () => {

	// 1.5 is still a valid TS `number`, so this fixture can be typed - it's Zod's `.int()`
	// refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a non-integer tier_current, invalid data', () => {
		const jsonObject: Interfaces.ITFT_TraitDTO_v1 = { ...validTrait, tier_current: 1.5 };

		let result = Validators.TFT_TraitValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject: any = { ...validTrait };
		delete jsonObject.name;

		let result = Validators.TFT_TraitValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Match UnitDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = { ...validUnit };

		let result: any = Validators.TFT_UnitValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		let result: any = Validators.TFT_UnitValidator.validate(validUnit);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object without "chosen" (excluded when not part of Fates set), is valid', () => {
		const jsonObject: Interfaces.ITFT_UnitDTO_v1 = {
			items: [1, 2],
			character_id: 'TFT10_Ahri',
			itemNames: ['TFT_Item_BlueBuff'],
			name: '',
			rarity: 2,
			tier: 2,
		};

		let result: any = Validators.TFT_UnitValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match UnitDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing itemNames, invalid data (strict)', () => {
		const jsonObject = {
			items: [1, 2],
			character_id: 'TFT10_Ahri',
			chosen: '',
			name: '',
			rarity: 2,
			tier: 2,
		};

		let result = Validators.TFT_UnitValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Match ParticipantDTO - Validate using validator', () => {

	test('Using an untyped JSON object (with companion/traits/units sub-entities) is valid', () => {
		const jsonObject = { ...validParticipant };

		let result: any = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with companion/traits/units sub-entities), is valid', () => {
		const jsonObject: Interfaces.ITFT_ParticipantDTO_v1 = validParticipant;

		let result: any = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match ParticipantDTO - Validate using validator', () => {

	// 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
	// `.length(78)` refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: Interfaces.ITFT_ParticipantDTO_v1 = {
			...validParticipant,
			puuid: 'tooShort',
		};

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with puuid typed as a number, invalid data', () => {
		const jsonObject = {
			...validParticipant,
			puuid: 123456,
		};

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('not a string');
	});

	test('Using an untyped JSON object missing puuid, invalid data', () => {
		const jsonObject: any = { ...validParticipant };
		delete jsonObject.puuid;

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('puuid is required');
	});

	test('Using an untyped JSON object missing win, invalid data (strict)', () => {
		const jsonObject: any = { ...validParticipant };
		delete jsonObject.win;

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	// The nested companion's item_ID is still a valid TS number (1.5), so the whole
	// ParticipantDTO fixture can be typed - it's the nested companion's Zod `.int()` refinement
	// that rejects it.
	test('Using a typed JSON object with an invalid nested companion sub-entity, invalid data', () => {
		const jsonObject: Interfaces.ITFT_ParticipantDTO_v1 = {
			...validParticipant,
			companion: { ...validCompanion, item_ID: 1.5 },
		};

		let result = Validators.TFT_MatchParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Match MetadataDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			data_version: '5',
			match_id: 'NA1_1234567890',
			participants: [validPuuid],
		};

		let result: any = Validators.TFT_MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_MetadataDTO_v1 = {
			data_version: '5',
			match_id: 'NA1_1234567890',
			participants: [validPuuid],
		};

		let result: any = Validators.TFT_MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match MetadataDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			data_version: '5',
			participants: [validPuuid],
		};

		let result = Validators.TFT_MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

const validInfo: Interfaces.ITFT_InfoDTO_v1 = {
	endOfGameResult: 'GameComplete',
	gameCreation: 1700000000000n,
	gameId: 1234567890n,
	game_datetime: 1700000000000n,
	game_length: 1800,
	game_variation: '',
	game_version: 'Version 14.1',
	mapId: 22,
	participants: [validParticipant],
	queue_id: 1090,
	queueId: 1090,
	tft_game_type: 'standard',
	tft_set_core_name: 'TFTSet10',
	tft_set_number: 10,
};

describe('Has a valid TFT_Match InfoDTO - Validate using validator directly', () => {

	test('Using an untyped JSON object (with a nested participant sub-entity) is valid', () => {
		const jsonObject = { ...validInfo };

		let result: any = Validators.TFT_InfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with a nested participant sub-entity), is valid', () => {
		let result: any = Validators.TFT_InfoValidator.validate(validInfo);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Match MatchDTO - Validate using validator', () => {

	test('Using an untyped JSON object (with nested metadata/info sub-entities) is valid', () => {
		const jsonObject = {
			metadata: {
				data_version: '5',
				match_id: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: validInfo,
		};

		let result: any = Validators.TFT_MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with nested metadata/info sub-entities), is valid', () => {
		const jsonObject: Interfaces.ITFT_MatchDTO_v1 = {
			metadata: {
				data_version: '5',
				match_id: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: validInfo,
		};

		let result: any = Validators.TFT_MatchValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Match MatchDTO - Validate using validator', () => {

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			metadata: {
				data_version: '5',
				match_id: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: validInfo,
			unknownField: 'nope',
		};

		let result = Validators.TFT_MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
