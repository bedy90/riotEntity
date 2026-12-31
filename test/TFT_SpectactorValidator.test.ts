import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid TFT_Spectactor BannedChampion - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			pickTurn: 1,
			championId: BigInt(266),
			teamId: BigInt(100),
		};

		let result: any = Validators.TFT_BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_BannedChampion_v5 = {
			pickTurn: 1,
			championId: BigInt(266),
			teamId: BigInt(100),
		};

		let result: any = Validators.TFT_BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Spectactor BannedChampion - Validate using validator', () => {

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			pickTurn: 1,
			championId: BigInt(266),
		};

		let result = Validators.TFT_BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Spectactor Participant - Validate using validator', () => {

	test('Using an untyped JSON object is valid (pas de champ bot, contrairement à Spectactor)', () => {
		const jsonObject = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: validPuuid,
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
		};

		let result: any = Validators.TFT_ParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid (pas de champ bot, contrairement à Spectactor)', () => {
		const jsonObject: Interfaces.ITFT_Participant_v5 = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: validPuuid,
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
		};

		let result: any = Validators.TFT_ParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Spectactor Participant - Validate using validator', () => {

	test('Using an untyped JSON object with a bot field (non reconnu ici, contrairement à Spectactor), invalid data (strict)', () => {
		const jsonObject = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: validPuuid,
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
			bot: false,
		};

		let result = Validators.TFT_ParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	// 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
	// `.length(78)` refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: Interfaces.ITFT_Participant_v5 = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: 'tooShort',
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
		};

		let result = Validators.TFT_ParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with puuid typed as a number, invalid data (exercises Common/ParticipantSchema_Global.ts, aliased here)', () => {
		const jsonObject = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: 123456,
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
		};

		let result = Validators.TFT_ParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('not a string');
	});

	test('Using an untyped JSON object missing puuid, invalid data (exercises Common/ParticipantSchema_Global.ts, aliased here)', () => {
		const jsonObject = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
		};

		let result = Validators.TFT_ParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('puuid is required');
	});

});

const validParticipant: Interfaces.ITFT_CurrentGameParticipant_v5 = {
	championId: BigInt(0),
	perks: {
		perkIds: [],
		perkStyle: BigInt(0),
		perkSubStyle: BigInt(0),
	},
	profileIconId: BigInt(1),
	teamId: BigInt(100),
	summonerId: 'summoner-id',
	puuid: validPuuid,
	spell1Id: BigInt(0),
	spell2Id: BigInt(0),
	gameCustomizationObjects: [],
};

describe('Has a valid TFT_Spectactor CurrentGameParticipant - Validate using validator directly', () => {

	test('Using an untyped JSON object (with the perks sub-entity) is valid', () => {
		const jsonObject = { ...validParticipant };

		let result: any = Validators.TFT_CurrentGameParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with the perks sub-entity), is valid', () => {
		let result: any = Validators.TFT_CurrentGameParticipantValidator.validate(validParticipant);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Spectactor CurrentGameParticipant - Validate using validator directly', () => {

	// 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
	// `.length(78)` refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: Interfaces.ITFT_CurrentGameParticipant_v5 = { ...validParticipant, puuid: 'tooShort' };

		let result = Validators.TFT_CurrentGameParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with puuid typed as a number, invalid data (exercises Common/CurrentGameParticipantSchema_Global.ts, aliased here)', () => {
		const jsonObject = { ...validParticipant, puuid: 123456 };

		let result = Validators.TFT_CurrentGameParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('not a string');
	});

	test('Using an untyped JSON object missing puuid, invalid data (exercises Common/CurrentGameParticipantSchema_Global.ts, aliased here)', () => {
		const { puuid: _removed, ...jsonObject } = validParticipant;

		let result = Validators.TFT_CurrentGameParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('puuid is required');
	});

});

describe('Has a valid TFT_Spectactor Perks - Validate using validator directly', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			perkIds: [BigInt(1), BigInt(2), BigInt(3)],
			perkStyle: BigInt(8000),
			perkSubStyle: BigInt(8100),
		};

		let result: any = Validators.TFT_PerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_Perks_v5 = {
			perkIds: [BigInt(1), BigInt(2), BigInt(3)],
			perkStyle: BigInt(8000),
			perkSubStyle: BigInt(8100),
		};

		let result: any = Validators.TFT_PerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Spectactor Observer - Validate using validator directly', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			encryptionKey: 'key',
		};

		let result: any = Validators.TFT_ObserverValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_Observer_v5 = {
			encryptionKey: 'key',
		};

		let result: any = Validators.TFT_ObserverValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Spectactor GameCustomizationObject - Validate using validator directly', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			category: 'category',
			content: 'content',
		};

		let result: any = Validators.TFT_GameCustomizationObjectValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_GameCustomizationObject_v5 = {
			category: 'category',
			content: 'content',
		};

		let result: any = Validators.TFT_GameCustomizationObjectValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Spectactor FeaturedGameInfo - Validate using validator directly', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			gameMode: 'TFT',
			gameLength: BigInt(300),
			mapId: BigInt(22),
			gameType: 'MATCHED_GAME',
			bannedChampions: [],
			gameId: BigInt(123456789),
			observers: { encryptionKey: 'key' },
			gameQueueConfigId: BigInt(1090),
			participants: [],
			platformId: 'NA1',
		};

		let result: any = Validators.TFT_FeaturedGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_FeaturedGameInfo_v5 = {
			gameMode: 'TFT',
			gameLength: BigInt(300),
			mapId: BigInt(22),
			gameType: 'MATCHED_GAME',
			bannedChampions: [],
			gameId: BigInt(123456789),
			observers: { encryptionKey: 'key' },
			gameQueueConfigId: BigInt(1090),
			participants: [],
			platformId: 'NA1',
		};

		let result: any = Validators.TFT_FeaturedGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Spectactor CurrentGameInfo - Validate using validator', () => {

	test('Using an untyped JSON object (with a nested participant sub-entity) is valid', () => {
		const jsonObject = {
			gameId: BigInt(123456789),
			gameType: 'MATCHED_GAME',
			gameStartTime: BigInt(1700000000000),
			mapId: BigInt(22),
			gameLength: BigInt(300),
			platformId: 'NA1',
			gameMode: 'TFT',
			bannedChampions: [],
			gameQueueConfigId: BigInt(1090),
			observers: { encryptionKey: 'key' },
			participants: [validParticipant],
		};

		let result: any = Validators.TFT_CurrentGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with a nested participant sub-entity), is valid', () => {
		const jsonObject: Interfaces.ITFT_CurrentGameInfo_v5 = {
			gameId: BigInt(123456789),
			gameType: 'MATCHED_GAME',
			gameStartTime: BigInt(1700000000000),
			mapId: BigInt(22),
			gameLength: BigInt(300),
			platformId: 'NA1',
			gameMode: 'TFT',
			bannedChampions: [],
			gameQueueConfigId: BigInt(1090),
			observers: { encryptionKey: 'key' },
			participants: [validParticipant],
		};

		let result: any = Validators.TFT_CurrentGameInfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Spectactor CurrentGameInfo - Validate using validator', () => {

	// The nested participant's puuid is still a valid TS string ('tooShort'), so the whole
	// CurrentGameInfo fixture can be typed - it's the nested participant's Zod `.length(78)`
	// refinement that rejects it.
	test('Using a typed JSON object with an invalid nested participant sub-entity, invalid data', () => {
		const jsonObject: Interfaces.ITFT_CurrentGameInfo_v5 = {
			gameId: BigInt(123456789),
			gameType: 'MATCHED_GAME',
			gameStartTime: BigInt(1700000000000),
			mapId: BigInt(22),
			gameLength: BigInt(300),
			platformId: 'NA1',
			gameMode: 'TFT',
			bannedChampions: [],
			gameQueueConfigId: BigInt(1090),
			observers: { encryptionKey: 'key' },
			participants: [{ ...validParticipant, puuid: 'tooShort' }],
		};

		let result = Validators.TFT_CurrentGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Spectactor FeaturedGames - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			gameList: [],
			clientRefreshInterval: BigInt(300),
		};

		let result: any = Validators.TFT_FeaturedGamesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_FeaturedGames_v5 = {
			gameList: [],
			clientRefreshInterval: BigInt(300),
		};

		let result: any = Validators.TFT_FeaturedGamesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Spectactor FeaturedGames - Validate using validator', () => {

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			gameList: [],
			clientRefreshInterval: BigInt(300),
			unknownField: 'nope',
		};

		let result = Validators.TFT_FeaturedGamesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
