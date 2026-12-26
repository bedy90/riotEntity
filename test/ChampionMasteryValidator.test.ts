import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid ChampionMasteryDTO - Validate using validator', () => {

    test('Using JSON object without nextSeasonMilestone (optional) is valid', () => {
        const jsonObject = {
            puuid: validPuuid,
            championPointsUntilNextLevel: 1000n,
            chestGranted: true,
            championId: 1n,
            lastPlayTime: 1700000000000n,
            championLevel: 7,
            championPoints: 123456,
            championPointsSinceLastLevel: 100n,
            markRequiredForNextLevel: 50,
            championSeasonMilestone: 1,
            tokensEarned: 2,
            milestoneGrades: ['A', 'B'],
        };

        let result: any = Validators.ChampionMasteryValidator.validate(jsonObject);

        if (!result.success) {
            console.log(result.error);
        }

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

    test('Using interface version with nextSeasonMilestone, is valid', () => {
        const intBySpecificVersion: Interfaces.IChampionMasteryDTO_v4 = {
            puuid: validPuuid,
            championPointsUntilNextLevel: 1000n,
            chestGranted: true,
            championId: 1n,
            lastPlayTime: 1700000000000n,
            championLevel: 7,
            championPoints: 123456,
            championPointsSinceLastLevel: 100n,
            markRequiredForNextLevel: 50,
            championSeasonMilestone: 1,
            nextSeasonMilestone: {
                requireGradeCounts: { A: 1 },
                rewardMarks: 2,
                bonus: false,
                rewardConfig: {
                    rewardValue: '1',
                    rewardType: 'CURRENCY',
                    maximumReward: 10,
                },
            },
            tokensEarned: 2,
            milestoneGrades: ['A', 'B'],
        };

        let result: any = Validators.ChampionMasteryValidator.validate(intBySpecificVersion);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has an invalid ChampionMasteryDTO - Validate using validator', () => {

    test('Using a missing puuid, invalid data', () => {
        const jsonObject = {
            championPointsUntilNextLevel: 1000n,
            chestGranted: true,
            championId: 1n,
            lastPlayTime: 1700000000000n,
            championLevel: 7,
            championPoints: 123456,
            championPointsSinceLastLevel: 100n,
            markRequiredForNextLevel: 50,
            championSeasonMilestone: 1,
            tokensEarned: 2,
            milestoneGrades: ['A', 'B'],
        };

        let result = Validators.ChampionMasteryValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('puuid is required');
    });

    test('Using a too-short puuid, invalid data', () => {
        const jsonObject = {
            puuid: 'tooShort',
            championPointsUntilNextLevel: 1000n,
            chestGranted: true,
            championId: 1n,
            lastPlayTime: 1700000000000n,
            championLevel: 7,
            championPoints: 123456,
            championPointsSinceLastLevel: 100n,
            markRequiredForNextLevel: 50,
            championSeasonMilestone: 1,
            tokensEarned: 2,
            milestoneGrades: ['A', 'B'],
        };

        let result = Validators.ChampionMasteryValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
        expect(result.error?.message).toContain('Must be 78 characters long');
    });

    test('Using a bigint field sent as a number, invalid data', () => {
        const jsonObject = {
            puuid: validPuuid,
            championPointsUntilNextLevel: 1000, // should be bigint
            chestGranted: true,
            championId: 1n,
            lastPlayTime: 1700000000000n,
            championLevel: 7,
            championPoints: 123456,
            championPointsSinceLastLevel: 100n,
            markRequiredForNextLevel: 50,
            championSeasonMilestone: 1,
            tokensEarned: 2,
            milestoneGrades: ['A', 'B'],
        };

        let result = Validators.ChampionMasteryValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(false);
        expect(result.error).not.toBeNull();
    });

    test('Using puuid typed as a number, invalid data', () => {
        const jsonObject = {
            puuid: 123456,
            championPointsUntilNextLevel: 1000n,
            chestGranted: true,
            championId: 1n,
            lastPlayTime: 1700000000000n,
            championLevel: 7,
            championPoints: 123456,
            championPointsSinceLastLevel: 100n,
            markRequiredForNextLevel: 50,
            championSeasonMilestone: 1,
            tokensEarned: 2,
            milestoneGrades: ['A', 'B'],
        };

        let result = Validators.ChampionMasteryValidator.validate(jsonObject);

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not a string');
    });

});

describe('Has a valid NextSeasonMilestonesDTO - Validate using validator directly', () => {

    test('Using JSON object is valid', () => {
        const jsonObject: Interfaces.INextSeasonMilestonesDTO_v4 = {
            requireGradeCounts: { A: 1 },
            rewardMarks: 2,
            bonus: false,
            rewardConfig: {
                rewardValue: '1',
                rewardType: 'CURRENCY',
                maximumReward: 10,
            },
        };

        let result: any = Validators.NextSeasonMilestonesValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});

describe('Has a valid RewardConfigDTO - Validate using validator directly', () => {

    test('Using JSON object is valid', () => {
        const jsonObject: Interfaces.IRewardConfigDTO_v4 = {
            rewardValue: '1',
            rewardType: 'CURRENCY',
            maximumReward: 10,
        };

        let result: any = Validators.RewardConfigValidator.validate(jsonObject);

        expect(result).not.toBeNull();
        expect(result.success).toBe(true);
    });

});
