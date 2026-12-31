import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid BannedChampion - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			pickTurn: 1,
			championId: BigInt(266),
			teamId: BigInt(100),
		};

		let result: any = Validators.BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.IBannedChampion_v4 = {
			pickTurn: 1,
			championId: BigInt(266),
			teamId: BigInt(100),
		};

		let result: any = Validators.BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid BannedChampion - Validate using validator', () => {

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			pickTurn: 1,
			championId: BigInt(266),
		};

		let result = Validators.BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid Observer - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			encryptionKey: 'key',
		};

		let result: any = Validators.ObserverValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.IObserver_v4 = {
			encryptionKey: 'key',
		};

		let result: any = Validators.ObserverValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid Observer - Validate using validator', () => {

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			encryptionKey: 'key',
			unknownField: 'nope',
		};

		let result = Validators.ObserverValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid Perks - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			perkIds: [BigInt(1), BigInt(2)],
			perkStyle: BigInt(8000),
			perkSubStyle: BigInt(8100),
		};

		let result: any = Validators.PerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.IPerks_v4 = {
			perkIds: [BigInt(1), BigInt(2)],
			perkStyle: BigInt(8000),
			perkSubStyle: BigInt(8100),
		};

		let result: any = Validators.PerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid Perks - Validate using validator', () => {

	test('Using an untyped JSON object with a perkIds entry sent as a number instead of bigint, invalid data', () => {
		const jsonObject = {
			perkIds: [1, 2],
			perkStyle: BigInt(8000),
			perkSubStyle: BigInt(8100),
		};

		let result = Validators.PerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid GameCustomizationObject - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			category: 'category',
			content: 'content',
		};

		let result: any = Validators.GameCustomizationObjectValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.IGameCustomizationObject_v4 = {
			category: 'category',
			content: 'content',
		};

		let result: any = Validators.GameCustomizationObjectValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid GameCustomizationObject - Validate using validator', () => {

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			category: 'category',
		};

		let result = Validators.GameCustomizationObjectValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid Participant - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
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

		let result: any = Validators.ParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.IParticipant_v4 = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: validPuuid,
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
			bot: false,
		};

		let result: any = Validators.ParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid Participant - Validate using validator', () => {

	// 'tooShort' is still a valid TS string, so this fixture can be typed - it's Zod's
	// `.length(78)` refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: Interfaces.IParticipant_v4 = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: 'tooShort',
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
			bot: false,
		};

		let result = Validators.ParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with puuid typed as a number, invalid data', () => {
		const jsonObject: any = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			puuid: 123456,
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
			bot: false,
		};

		let result = Validators.ParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('not a string');
	});

	test('Using an untyped JSON object missing puuid, invalid data', () => {
		const jsonObject: any = {
			spell2Id: BigInt(4),
			profileIconId: BigInt(1),
			summonerId: 'summoner-id',
			championId: BigInt(266),
			teamId: BigInt(100),
			spell1Id: BigInt(7),
			bot: false,
		};

		let result = Validators.ParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('puuid is required');
	});

});

describe('Has a valid CurrentGameParticipant - Validate using validator', () => {

	test('Using an untyped JSON object (with the perks sub-entity) is valid', () => {
		const jsonObject = {
			championId: BigInt(266),
			perks: {
				perkIds: [BigInt(1)],
				perkStyle: BigInt(8000),
				perkSubStyle: BigInt(8100),
			},
			profileIconId: BigInt(1),
			teamId: BigInt(100),
			summonerId: 'summoner-id',
			puuid: validPuuid,
			spell1Id: BigInt(7),
			spell2Id: BigInt(4),
			gameCustomizationObjects: [],
			bot: false,
		};

		let result: any = Validators.CurrentGameParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with the perks sub-entity), is valid', () => {
		const jsonObject: Interfaces.ICurrentGameParticipant_v4 = {
			championId: BigInt(266),
			perks: {
				perkIds: [BigInt(1)],
				perkStyle: BigInt(8000),
				perkSubStyle: BigInt(8100),
			},
			profileIconId: BigInt(1),
			teamId: BigInt(100),
			summonerId: 'summoner-id',
			puuid: validPuuid,
			spell1Id: BigInt(7),
			spell2Id: BigInt(4),
			gameCustomizationObjects: [],
			bot: false,
		};

		let result: any = Validators.CurrentGameParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid CurrentGameParticipant - Validate using validator', () => {

	test('Using an untyped JSON object with puuid typed as a number, invalid data', () => {
		const jsonObject: any = {
			championId: BigInt(266),
			perks: {
				perkIds: [BigInt(1)],
				perkStyle: BigInt(8000),
				perkSubStyle: BigInt(8100),
			},
			profileIconId: BigInt(1),
			teamId: BigInt(100),
			summonerId: 'summoner-id',
			puuid: 123456,
			spell1Id: BigInt(7),
			spell2Id: BigInt(4),
			gameCustomizationObjects: [],
			bot: false,
		};

		let result = Validators.CurrentGameParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('not a string');
	});

	test('Using an untyped JSON object missing puuid, invalid data', () => {
		const jsonObject: any = {
			championId: BigInt(266),
			perks: {
				perkIds: [BigInt(1)],
				perkStyle: BigInt(8000),
				perkSubStyle: BigInt(8100),
			},
			profileIconId: BigInt(1),
			teamId: BigInt(100),
			summonerId: 'summoner-id',
			spell1Id: BigInt(7),
			spell2Id: BigInt(4),
			gameCustomizationObjects: [],
			bot: false,
		};

		let result = Validators.CurrentGameParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
		expect(result.error?.message).toContain('puuid is required');
	});

});

describe('Has a valid FeaturedGameInfo - Validate using validator', () => {

	test('Using an untyped JSON object (with a nested participant sub-entity) is valid', () => {
		const jsonObject = {
			gameMode: 'ARAM',
			gameLength: BigInt(300),
			mapId: BigInt(12),
			gameType: 'MATCHED_GAME',
			bannedChampions: [],
			gameId: BigInt(123456789),
			observers: { encryptionKey: 'key' },
			gameQueueConfigId: BigInt(450),
			participants: [
				{
					spell2Id: BigInt(4),
					profileIconId: BigInt(1),
					summonerId: 'summoner-id',
					puuid: validPuuid,
					championId: BigInt(266),
					teamId: BigInt(100),
					spell1Id: BigInt(7),
				},
			],
			platformId: 'NA1',
		};

		let result: any = Validators.FeaturedGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with a nested participant sub-entity), is valid', () => {
		const jsonObject: Interfaces.IFeaturedGameInfo_v4 = {
			gameMode: 'ARAM',
			gameLength: BigInt(300),
			mapId: BigInt(12),
			gameType: 'MATCHED_GAME',
			bannedChampions: [],
			gameId: BigInt(123456789),
			observers: { encryptionKey: 'key' },
			gameQueueConfigId: BigInt(450),
			participants: [
				{
					spell2Id: BigInt(4),
					profileIconId: BigInt(1),
					summonerId: 'summoner-id',
					puuid: validPuuid,
					championId: BigInt(266),
					teamId: BigInt(100),
					spell1Id: BigInt(7),
				},
			],
			platformId: 'NA1',
		};

		let result: any = Validators.FeaturedGameInfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid FeaturedGameInfo - Validate using validator', () => {

	// The nested participant's puuid is still a valid TS string ('tooShort'), so the whole
	// FeaturedGameInfo fixture can be typed - it's the nested participant's Zod `.length(78)`
	// refinement that rejects it.
	test('Using a typed JSON object with an invalid nested participant sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IFeaturedGameInfo_v4 = {
			gameMode: 'ARAM',
			gameLength: BigInt(300),
			mapId: BigInt(12),
			gameType: 'MATCHED_GAME',
			bannedChampions: [],
			gameId: BigInt(123456789),
			observers: { encryptionKey: 'key' },
			gameQueueConfigId: BigInt(450),
			participants: [
				{
					spell2Id: BigInt(4),
					profileIconId: BigInt(1),
					summonerId: 'summoner-id',
					puuid: 'tooShort',
					championId: BigInt(266),
					teamId: BigInt(100),
					spell1Id: BigInt(7),
				},
			],
			platformId: 'NA1',
		};

		let result = Validators.FeaturedGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid FeaturedGames - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			gameList: [],
			clientRefreshInterval: BigInt(300),
		};

		let result: any = Validators.FeaturedGamesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.IFeaturedGames_v4 = {
			gameList: [],
			clientRefreshInterval: BigInt(300),
		};

		let result: any = Validators.FeaturedGamesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid FeaturedGames - Validate using validator', () => {

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			gameList: [],
			clientRefreshInterval: BigInt(300),
			unknownField: 'nope',
		};

		let result = Validators.FeaturedGamesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid CurrentGameInfo - Validate using validator', () => {

	test('Using an untyped JSON object (with a nested participant sub-entity) is valid', () => {
		const jsonObject = {
			gameId: BigInt(123456789),
			gameType: 'MATCHED_GAME',
			gameStartTime: BigInt(1700000000000),
			mapId: BigInt(12),
			gameLength: BigInt(300),
			platformId: 'NA1',
			gameMode: 'ARAM',
			bannedChampions: [],
			gameQueueConfigId: BigInt(450),
			observers: { encryptionKey: 'key' },
			participants: [
				{
					championId: BigInt(266),
					perks: {
						perkIds: [BigInt(1)],
						perkStyle: BigInt(8000),
						perkSubStyle: BigInt(8100),
					},
					profileIconId: BigInt(1),
					teamId: BigInt(100),
					summonerId: 'summoner-id',
					puuid: validPuuid,
					spell1Id: BigInt(7),
					spell2Id: BigInt(4),
					gameCustomizationObjects: [],
				},
			],
		};

		let result: any = Validators.CurrentGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with a nested participant sub-entity), is valid', () => {
		const jsonObject: Interfaces.ICurrentGameInfo_v4 = {
			gameId: BigInt(123456789),
			gameType: 'MATCHED_GAME',
			gameStartTime: BigInt(1700000000000),
			mapId: BigInt(12),
			gameLength: BigInt(300),
			platformId: 'NA1',
			gameMode: 'ARAM',
			bannedChampions: [],
			gameQueueConfigId: BigInt(450),
			observers: { encryptionKey: 'key' },
			participants: [
				{
					championId: BigInt(266),
					perks: {
						perkIds: [BigInt(1)],
						perkStyle: BigInt(8000),
						perkSubStyle: BigInt(8100),
					},
					profileIconId: BigInt(1),
					teamId: BigInt(100),
					summonerId: 'summoner-id',
					puuid: validPuuid,
					spell1Id: BigInt(7),
					spell2Id: BigInt(4),
					gameCustomizationObjects: [],
				},
			],
		};

		let result: any = Validators.CurrentGameInfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid CurrentGameInfo - Validate using validator', () => {

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			gameId: BigInt(123456789),
			gameType: 'MATCHED_GAME',
			gameStartTime: BigInt(1700000000000),
			mapId: BigInt(12),
			gameLength: BigInt(300),
			platformId: 'NA1',
			gameMode: 'ARAM',
			bannedChampions: [],
			gameQueueConfigId: BigInt(450),
			observers: { encryptionKey: 'key' },
			participants: [],
			unknownField: 'nope',
		};

		let result = Validators.CurrentGameInfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
