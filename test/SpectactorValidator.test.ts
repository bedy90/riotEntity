import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid BannedChampion - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			pickTurn: 1,
			championId: BigInt(266),
			teamId: BigInt(100),
		};

		let result: any = Validators.BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid Observer - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			encryptionKey: 'key',
		};

		let result: any = Validators.ObserverValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid Perks - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			perkIds: [BigInt(1), BigInt(2)],
			perkStyle: BigInt(8000),
			perkSubStyle: BigInt(8100),
		};

		let result: any = Validators.PerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid GameCustomizationObject - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			category: 'category',
			content: 'content',
		};

		let result: any = Validators.GameCustomizationObjectValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid Participant - Validate using validator', () => {

	test('Using JSON object is valid', () => {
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

	test('Using a too-short puuid, invalid data', () => {
		const jsonObject = {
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

	test('Using a puuid typed as a number, invalid data', () => {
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

	test('Using a missing puuid, invalid data', () => {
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

	test('Using JSON object is valid', () => {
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

	test('Using a puuid typed as a number, invalid data', () => {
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

	test('Using a missing puuid, invalid data', () => {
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

	test('Using JSON object is valid', () => {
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

describe('Has a valid FeaturedGames - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IFeaturedGames_v4 = {
			gameList: [],
			clientRefreshInterval: BigInt(300),
		};

		let result: any = Validators.FeaturedGamesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid CurrentGameInfo - Validate using validator', () => {

	test('Using JSON object is valid', () => {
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

	test('Using an unknown extra field, invalid data (strict)', () => {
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
