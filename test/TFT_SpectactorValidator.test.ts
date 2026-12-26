import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid TFT_Spectactor BannedChampion - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			pickTurn: 1,
			championId: BigInt(266),
			teamId: BigInt(100),
		};

		let result: any = Validators.TFT_BannedChampionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Spectactor Participant - Validate using validator', () => {

	test('Using JSON object is valid (pas de champ bot, contrairement à Spectactor)', () => {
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

	test('Using a bot field (non reconnu ici, contrairement à Spectactor), invalid data (strict)', () => {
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

});

describe('Has a valid TFT_Spectactor CurrentGameInfo - Validate using validator', () => {

	test('Using JSON object is valid', () => {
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
			participants: [
				{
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
				},
			],
		};

		let result: any = Validators.TFT_CurrentGameInfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Spectactor FeaturedGames - Validate using validator', () => {

	test('Using JSON object is valid', () => {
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

	test('Using an unknown extra field, invalid data (strict)', () => {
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
