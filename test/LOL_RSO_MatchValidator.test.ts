import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

const validInfo: Interfaces.IRSOMatch_MatchDTO_v1['info'] = {
	endOfGameResult: 'GameComplete',
	gameCreation: 1700000000000n,
	gameDuration: 1800n,
	gameEndTimestamp: 1700001800000n,
	gameId: 1234567890n,
	gameMode: 'CLASSIC',
	gameName: 'teambuilder-match-1234567890',
	gameStartTimestamp: 1700000100000n,
	gameType: 'MATCHED_GAME',
	gameVersion: '14.1.1',
	mapId: 11,
	participants: [],
	platformId: 'NA1',
	queueId: 420,
	teams: [],
	tournamentCode: '',
};

describe('Has a valid LOL_RSO_Match MatchDTO - Validate using validator', () => {

	test('Using an untyped JSON object (no participants/teams) is valid', () => {
		const jsonObject = {
			metadata: {
				dataVersion: '2',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: validInfo,
		};

		let result: any = Validators.RSOMatch_MatchValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (no participants/teams), is valid', () => {
		const jsonObject: Interfaces.IRSOMatch_MatchDTO_v1 = {
			metadata: {
				dataVersion: '2',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: validInfo,
		};

		let result: any = Validators.RSOMatch_MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid LOL_RSO_Match MatchDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing the info sub-entity, invalid data', () => {
		const jsonObject = {
			metadata: {
				dataVersion: '2',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
		};

		let result = Validators.RSOMatch_MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			metadata: {
				dataVersion: '2',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: {} as any,
			unknownField: 'nope',
		};

		let result = Validators.RSOMatch_MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
