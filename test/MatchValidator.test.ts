import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid BanDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IBanDTO_v5 = {
			championId: 266,
			pickTurn: 1,
		};

		let result: any = Validators.BanValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid ObjectiveDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IObjectiveDTO_v5 = {
			first: true,
			kills: 2,
		};

		let result: any = Validators.ObjectiveValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid ObjectivesDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const objective: Interfaces.IObjectiveDTO_v5 = { first: true, kills: 1 };
		const jsonObject: Interfaces.IObjectivesDTO_v5 = {
			baron: objective,
			champion: objective,
			dragon: objective,
			horde: objective,
			inhibitor: objective,
			riftHerald: objective,
			tower: objective,
		};

		let result: any = Validators.ObjectivesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ObjectivesDTO - Validate using validator', () => {

	test('Using a missing field, invalid data', () => {
		const objective = { first: true, kills: 1 };
		const jsonObject = {
			baron: objective,
			champion: objective,
			dragon: objective,
			horde: objective,
			inhibitor: objective,
			tower: objective,
		};

		let result = Validators.ObjectivesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid PerkStatsDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IPerkStatsDTO_v5 = {
			defense: 1,
			flex: 2,
			offense: 3,
		};

		let result: any = Validators.PerkStatsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid PerkStyleSelectionDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IPerkStyleSelectionDTO_v5 = {
			perk: 1,
			var1: 2,
			var2: 3,
			var3: 4,
		};

		let result: any = Validators.PerkStyleSelectionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid PerkStyleDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IPerkStyleDTO_v5 = {
			description: 'primaryStyle',
			selections: [
				{ perk: 1, var1: 2, var2: 3, var3: 4 },
			],
			style: 8000,
		};

		let result: any = Validators.PerkStyleValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid PerksDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IPerksDTO_v5 = {
			statPerks: { defense: 1, flex: 2, offense: 3 },
			styles: [
				{ description: 'primaryStyle', selections: [{ perk: 1, var1: 2, var2: 3, var3: 4 }], style: 8000 },
			],
		};

		let result: any = Validators.MatchPerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid MissionsDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IMissionsDTO_v5 = {
			playerScore0: 0, playerScore1: 0, playerScore2: 0, playerScore3: 0,
			playerScore4: 0, playerScore5: 0, playerScore6: 0, playerScore7: 0,
			playerScore8: 0, playerScore9: 0, playerScore10: 0, playerScore11: 0,
		};

		let result: any = Validators.MissionsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TeamDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITeamDTO_v5 = {
			bans: [{ championId: 266, pickTurn: 1 }],
			objectives: {
				baron: { first: true, kills: 1 },
				champion: { first: true, kills: 1 },
				dragon: { first: true, kills: 1 },
				horde: { first: true, kills: 1 },
				inhibitor: { first: true, kills: 1 },
				riftHerald: { first: true, kills: 1 },
				tower: { first: true, kills: 1 },
			},
			teamId: 100,
			win: true,
		};

		let result: any = Validators.TeamValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid MetadataDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IMetadataDTO_v5 = {
			dataVersion: '2',
			matchId: 'NA1_1234567890',
			participants: [validPuuid],
		};

		let result: any = Validators.MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

function buildValidChallenges(): Interfaces.IChallengesDTO_v5 {
	return {
        AssistStreakCount: 0,
        baronBuffGoldAdvantageOverThreshold: 0,
        controlWardTimeCoverageInRiverOrEnemyHalf: 0,
        earliestBaron: 0,
        earliestDragonTakedown: 0,
        earliestElderDragon: 0,
        earlyLaningPhaseGoldExpAdvantage: 0,
        fasterSupportQuestCompletion: 0,
        fastestLegendary: 0,
        hadAfkTeammate: 0,
        highestChampionDamage: 0,
        highestCrowdControlScore: 0,
        highestWardKills: 0,
        junglerKillsEarlyJungle: 0,
        killsOnLanersEarlyJungleAsJungler: 0,
        laningPhaseGoldExpAdvantage: 0,
        legendaryCount: 0,
        maxCsAdvantageOnLaneOpponent: 0,
        maxLevelLeadLaneOpponent: 0,
        mostWardsDestroyedOneSweeper: 0,
        mythicItemUsed: 0,
        playedChampSelectPosition: 0,
        soloTurretsLategame: 0,
        takedownsFirst25Minutes: 0,
        teleportTakedowns: 0,
        thirdInhibitorDestroyedTime: 0,
        threeWardsOneSweeperCount: 0,
        visionScoreAdvantageLaneOpponent: 0,
        InfernalScalePickup: 0,
        fistBumpParticipation: 0,
        voidMonsterKill: 0,
        abilityUses: 0,
        acesBefore15Minutes: 0,
        alliedJungleMonsterKills: 0,
        baronTakedowns: 0,
        blastConeOppositeOpponentCount: 0,
        bountyGold: 0,
        buffsStolen: 0,
        completeSupportQuestInTime: 0,
        controlWardsPlaced: 0,
        damagePerMinute: 0,
        damageTakenOnTeamPercentage: 0,
        dancedWithRiftHerald: 0,
        deathsByEnemyChamps: 0,
        dodgeSkillShotsSmallWindow: 0,
        doubleAces: 0,
        dragonTakedowns: 0,
        legendaryItemUsed: [],
        effectiveHealAndShielding: 0,
        elderDragonKillsWithOpposingSoul: 0,
        elderDragonMultikills: 0,
        enemyChampionImmobilizations: 0,
        enemyJungleMonsterKills: 0,
        epicMonsterKillsNearEnemyJungler: 0,
        epicMonsterKillsWithin30SecondsOfSpawn: 0,
        epicMonsterSteals: 0,
        epicMonsterStolenWithoutSmite: 0,
        firstTurretKilled: 0,
        firstTurretKilledTime: 0,
        flawlessAces: 0,
        fullTeamTakedown: 0,
        gameLength: 0,
        getTakedownsInAllLanesEarlyJungleAsLaner: 0,
        goldPerMinute: 0,
        hadOpenNexus: 0,
        immobilizeAndKillWithAlly: 0,
        initialBuffCount: 0,
        initialCrabCount: 0,
        jungleCsBefore10Minutes: 0,
        junglerTakedownsNearDamagedEpicMonster: 0,
        kda: 0,
        killAfterHiddenWithAlly: 0,
        killedChampTookFullTeamDamageSurvived: 0,
        killingSprees: 0,
        killParticipation: 0,
        killsNearEnemyTurret: 0,
        killsOnOtherLanesEarlyJungleAsLaner: 0,
        killsOnRecentlyHealedByAramPack: 0,
        killsUnderOwnTurret: 0,
        killsWithHelpFromEpicMonster: 0,
        knockEnemyIntoTeamAndKill: 0,
        kTurretsDestroyedBeforePlatesFall: 0,
        landSkillShotsEarlyGame: 0,
        laneMinionsFirst10Minutes: 0,
        lostAnInhibitor: 0,
        maxKillDeficit: 0,
        mejaisFullStackInTime: 0,
        moreEnemyJungleThanOpponent: 0,
        multiKillOneSpell: 0,
        multikills: 0,
        multikillsAfterAggressiveFlash: 0,
        multiTurretRiftHeraldCount: 0,
        outerTurretExecutesBefore10Minutes: 0,
        outnumberedKills: 0,
        outnumberedNexusKill: 0,
        perfectDragonSoulsTaken: 0,
        perfectGame: 0,
        pickKillWithAlly: 0,
        poroExplosions: 0,
        quickCleanse: 0,
        quickFirstTurret: 0,
        quickSoloKills: 0,
        riftHeraldTakedowns: 0,
        saveAllyFromDeath: 0,
        scuttleCrabKills: 0,
        shortestTimeToAceFromFirstTakedown: 0,
        skillshotsDodged: 0,
        skillshotsHit: 0,
        snowballsHit: 0,
        soloBaronKills: 0,
        SWARM_DefeatAatrox: 0,
        SWARM_DefeatBriar: 0,
        SWARM_DefeatMiniBosses: 0,
        SWARM_EvolveWeapon: 0,
        SWARM_Have3Passives: 0,
        SWARM_KillEnemy: 0,
        SWARM_PickupGold: 0,
        SWARM_ReachLevel50: 0,
        SWARM_Survive15Min: 0,
        SWARM_WinWith5EvolvedWeapons: 0,
        soloKills: 0,
        stealthWardsPlaced: 0,
        survivedSingleDigitHpCount: 0,
        survivedThreeImmobilizesInFight: 0,
        takedownOnFirstTurret: 0,
        takedowns: 0,
        takedownsAfterGainingLevelAdvantage: 0,
        takedownsBeforeJungleMinionSpawn: 0,
        takedownsFirstXMinutes: 0,
        takedownsInAlcove: 0,
        takedownsInEnemyFountain: 0,
        teamBaronKills: 0,
        teamDamagePercentage: 0,
        teamElderDragonKills: 0,
        teamRiftHeraldKills: 0,
        tookLargeDamageSurvived: 0,
        turretPlatesTaken: 0,
        turretsTakenWithRiftHerald: 0,
        turretTakedowns: 0,
        twentyMinionsIn3SecondsCount: 0,
        twoWardsOneSweeperCount: 0,
        unseenRecalls: 0,
        visionScorePerMinute: 0,
        wardsGuarded: 0,
        wardTakedowns: 0,
        wardTakedownsBefore20M: 0,
	};
}

describe('Has a valid ChallengesDTO - Validate using validator', () => {

	test('Using a fully built JSON object is valid', () => {
		const jsonObject = buildValidChallenges();

		let result: any = Validators.ChallengesValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ChallengesDTO - Validate using validator', () => {

	test('Using a string instead of a number, invalid data', () => {
		const jsonObject: any = buildValidChallenges();
		jsonObject.kda = 'not-a-number';

		let result = Validators.ChallengesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid ParticipantDTO - Validate using validator', () => {

	test('Using a fully built JSON object is valid', () => {
		const jsonObject: any = {
			allInPings: 0, assistMePings: 0, assists: 2, baronKills: 0, bountyLevel: 0,
			champExperience: 1000, champLevel: 10, championId: 266, championName: 'Aatrox',
			commandPings: 0, championTransform: 0, consumablesPurchased: 1,
			challenges: buildValidChallenges(),
			damageDealtToBuildings: 0, damageDealtToObjectives: 0, damageDealtToTurrets: 0,
			damageSelfMitigated: 0, deaths: 2, detectorWardsPlaced: 1, doubleKills: 0, dragonKills: 0,
			eligibleForProgression: true, enemyMissingPings: 0, enemyVisionPings: 0,
			firstBloodAssist: false, firstBloodKill: false, firstTowerAssist: false, firstTowerKill: false,
			gameEndedInEarlySurrender: false, gameEndedInSurrender: false, holdPings: 0, getBackPings: 0,
			goldEarned: 10000, goldSpent: 9500,
			individualPosition: 'TOP', inhibitorKills: 0, inhibitorTakedowns: 0, inhibitorsLost: 0,
			item0: 0, item1: 0, item2: 0, item3: 0, item4: 0, item5: 0, item6: 0,
			itemsPurchased: 5, killingSprees: 1, kills: 5, lane: 'TOP',
			largestCriticalStrike: 0, largestKillingSpree: 1, largestMultiKill: 1,
			longestTimeSpentLiving: 500, magicDamageDealt: 0, magicDamageDealtToChampions: 0,
			magicDamageTaken: 0,
			missions: {
				playerScore0: 0, playerScore1: 0, playerScore2: 0, playerScore3: 0,
				playerScore4: 0, playerScore5: 0, playerScore6: 0, playerScore7: 0,
				playerScore8: 0, playerScore9: 0, playerScore10: 0, playerScore11: 0,
			},
			neutralMinionsKilled: 0, needVisionPings: 0, nexusKills: 0, nexusTakedowns: 0, nexusLost: 0,
			objectivesStolen: 0, objectivesStolenAssists: 0, onMyWayPings: 0, participantId: 1,
			playerScore0: 0, playerScore1: 0, playerScore2: 0, playerScore3: 0,
			playerScore4: 0, playerScore5: 0, playerScore6: 0, playerScore7: 0,
			playerScore8: 0, playerScore9: 0, playerScore10: 0, playerScore11: 0,
			pentaKills: 0,
			perks: {
				statPerks: { defense: 1, flex: 2, offense: 3 },
				styles: [{ description: 'primaryStyle', selections: [{ perk: 1, var1: 2, var2: 3, var3: 4 }], style: 8000 }],
			},
			physicalDamageDealt: 0, physicalDamageDealtToChampions: 0, physicalDamageTaken: 0,
			placement: 0, playerAugment1: 0, playerAugment2: 0, playerAugment3: 0, playerAugment4: 0,
			playerSubteamId: 0, pushPings: 0, profileIcon: 1,
			puuid: validPuuid,
			quadraKills: 0, riotIdGameName: 'Player', riotIdTagline: 'NA1', role: 'SOLO',
			sightWardsBoughtInGame: 0,
			spell1Casts: 0, spell2Casts: 0, spell3Casts: 0, spell4Casts: 0,
			summoner1Casts: 0, summoner1Id: 4, summoner2Casts: 0, summoner2Id: 12,
			summonerId: 'summoner-id', summonerLevel: 200, summonerName: 'Player',
			teamEarlySurrendered: false, teamId: 100, teamPosition: 'TOP',
			timeCCingOthers: 0, timePlayed: 1800,
			totalAllyJungleMinionsKilled: 0, totalDamageDealt: 0, totalDamageDealtToChampions: 0,
			totalDamageShieldedOnTeammates: 0, totalDamageTaken: 0, totalEnemyJungleMinionsKilled: 0,
			totalHeal: 0, totalHealsOnTeammates: 0, totalMinionsKilled: 0,
			totalTimeCCDealt: 0, totalTimeSpentDead: 0, totalUnitsHealed: 0,
			tripleKills: 0, trueDamageDealt: 0, trueDamageDealtToChampions: 0, trueDamageTaken: 0,
			turretKills: 0, turretTakedowns: 0, turretsLost: 0, unrealKills: 0,
			visionScore: 10, visionClearedPings: 0, visionWardsBoughtInGame: 0,
			wardsKilled: 0, wardsPlaced: 0, win: true,
		};

		let result: any = Validators.MatchParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a too-short puuid, invalid data', () => {
		const jsonObject: any = { puuid: 'tooShort' };

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a puuid typed as a number, invalid data', () => {
		const jsonObject: any = { puuid: 123456 };

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('not a string');
	});

	test('Using a missing puuid, invalid data', () => {
		const jsonObject: any = {};

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('puuid is required');
	});

});

describe('Has a valid InfoDTO - Validate using validator directly', () => {

	test('Using JSON object (no participants/teams) is valid', () => {
		const jsonObject: Interfaces.IInfoDTO_v5 = {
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

		let result: any = Validators.InfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid MatchDTO - Validate using validator', () => {

	test('Using an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			metadata: {
				dataVersion: '2',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: {} as any,
			unknownField: 'nope',
		};

		let result = Validators.MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
