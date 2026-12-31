import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

function buildValidBan(): Interfaces.IBanDTO_v5 {
	return { championId: 266, pickTurn: 1 };
}

describe('Has a valid BanDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = { championId: 266, pickTurn: 1 };

		let result: any = Validators.BanValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidBan();

		let result: any = Validators.BanValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid BanDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a missing field, invalid data', () => {
		const jsonObject = { championId: 266 };

		let result = Validators.BanValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	// 1.5 est un `number` TS valide : seul le raffinement Zod `.int()` le rejette.
	test('Using a typed JSON object with a non-integer pickTurn, invalid data', () => {
		const jsonObject: Interfaces.IBanDTO_v5 = { ...buildValidBan(), pickTurn: 1.5 };

		let result = Validators.BanValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidObjective(): Interfaces.IObjectiveDTO_v5 {
	return { first: true, kills: 2 };
}

describe('Has a valid ObjectiveDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = { first: true, kills: 2 };

		let result: any = Validators.ObjectiveValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidObjective();

		let result: any = Validators.ObjectiveValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ObjectiveDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer kills, invalid data', () => {
		const jsonObject: Interfaces.IObjectiveDTO_v5 = { ...buildValidObjective(), kills: 2.5 };

		let result = Validators.ObjectiveValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidObjectives(): Interfaces.IObjectivesDTO_v5 {
	const objective = buildValidObjective();
	return {
		baron: objective,
		champion: objective,
		dragon: objective,
		horde: objective,
		inhibitor: objective,
		riftHerald: objective,
		tower: objective,
	};
}

describe('Has a valid ObjectivesDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const objective = { first: true, kills: 1 };
		const jsonObject = {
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

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidObjectives();

		let result: any = Validators.ObjectivesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ObjectivesDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a missing field, invalid data', () => {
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

	test('Using a typed JSON object with an invalid nested baron sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IObjectivesDTO_v5 = {
			...buildValidObjectives(),
			baron: { ...buildValidObjective(), kills: 1.5 },
		};

		let result = Validators.ObjectivesValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidPerkStats(): Interfaces.IPerkStatsDTO_v5 {
	return { defense: 1, flex: 2, offense: 3 };
}

describe('Has a valid PerkStatsDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = { defense: 1, flex: 2, offense: 3 };

		let result: any = Validators.PerkStatsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidPerkStats();

		let result: any = Validators.PerkStatsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PerkStatsDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer defense, invalid data', () => {
		const jsonObject: Interfaces.IPerkStatsDTO_v5 = { ...buildValidPerkStats(), defense: 1.5 };

		let result = Validators.PerkStatsValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidPerkStyleSelection(): Interfaces.IPerkStyleSelectionDTO_v5 {
	return { perk: 1, var1: 2, var2: 3, var3: 4 };
}

describe('Has a valid PerkStyleSelectionDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = { perk: 1, var1: 2, var2: 3, var3: 4 };

		let result: any = Validators.PerkStyleSelectionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidPerkStyleSelection();

		let result: any = Validators.PerkStyleSelectionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PerkStyleSelectionDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer var1, invalid data', () => {
		const jsonObject: Interfaces.IPerkStyleSelectionDTO_v5 = { ...buildValidPerkStyleSelection(), var1: 2.5 };

		let result = Validators.PerkStyleSelectionValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidPerkStyle(): Interfaces.IPerkStyleDTO_v5 {
	return {
		description: 'primaryStyle',
		selections: [buildValidPerkStyleSelection()],
		style: 8000,
	};
}

describe('Has a valid PerkStyleDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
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

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidPerkStyle();

		let result: any = Validators.PerkStyleValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PerkStyleDTO - Validate using validator', () => {

	test('Using a typed JSON object with an invalid nested selection sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IPerkStyleDTO_v5 = {
			...buildValidPerkStyle(),
			selections: [{ ...buildValidPerkStyleSelection(), perk: 1.5 }],
		};

		let result = Validators.PerkStyleValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidPerks(): Interfaces.IPerksDTO_v5 {
	return {
		statPerks: buildValidPerkStats(),
		styles: [buildValidPerkStyle()],
	};
}

describe('Has a valid PerksDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			statPerks: { defense: 1, flex: 2, offense: 3 },
			styles: [
				{ description: 'primaryStyle', selections: [{ perk: 1, var1: 2, var2: 3, var3: 4 }], style: 8000 },
			],
		};

		let result: any = Validators.MatchPerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidPerks();

		let result: any = Validators.MatchPerksValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PerksDTO - Validate using validator', () => {

	test('Using a typed JSON object with an invalid nested statPerks sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IPerksDTO_v5 = {
			...buildValidPerks(),
			statPerks: { ...buildValidPerkStats(), offense: 3.5 },
		};

		let result = Validators.MatchPerksValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidMissions(): Interfaces.IMissionsDTO_v5 {
	return {
		playerScore0: 0, playerScore1: 0, playerScore2: 0, playerScore3: 0,
		playerScore4: 0, playerScore5: 0, playerScore6: 0, playerScore7: 0,
		playerScore8: 0, playerScore9: 0, playerScore10: 0, playerScore11: 0,
	};
}

describe('Has a valid MissionsDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			playerScore0: 0, playerScore1: 0, playerScore2: 0, playerScore3: 0,
			playerScore4: 0, playerScore5: 0, playerScore6: 0, playerScore7: 0,
			playerScore8: 0, playerScore9: 0, playerScore10: 0, playerScore11: 0,
		};

		let result: any = Validators.MissionsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidMissions();

		let result: any = Validators.MissionsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid MissionsDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer playerScore0, invalid data', () => {
		const jsonObject: Interfaces.IMissionsDTO_v5 = { ...buildValidMissions(), playerScore0: 0.5 };

		let result = Validators.MissionsValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidTeam(): Interfaces.ITeamDTO_v5 {
	return {
		bans: [buildValidBan()],
		objectives: buildValidObjectives(),
		teamId: 100,
		win: true,
	};
}

describe('Has a valid TeamDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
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

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidTeam();

		let result: any = Validators.TeamValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TeamDTO - Validate using validator', () => {

	test('Using a typed JSON object with an invalid nested ban sub-entity, invalid data', () => {
		const jsonObject: Interfaces.ITeamDTO_v5 = {
			...buildValidTeam(),
			bans: [{ ...buildValidBan(), championId: 266.5 }],
		};

		let result = Validators.TeamValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidMetadata(): Interfaces.IMetadataDTO_v5 {
	return {
		dataVersion: '2',
		matchId: 'NA1_1234567890',
		participants: [validPuuid],
	};
}

describe('Has a valid MetadataDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			dataVersion: '2',
			matchId: 'NA1_1234567890',
			participants: [validPuuid],
		};

		let result: any = Validators.MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidMetadata();

		let result: any = Validators.MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid MetadataDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a missing field, invalid data', () => {
		const jsonObject = { dataVersion: '2', matchId: 'NA1_1234567890' };

		let result = Validators.MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = { ...buildValidMetadata(), unknownField: 'nope' };

		let result = Validators.MetadataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

function buildValidChallenges(): Interfaces.IChallengesDTO_v5 {
	return {
        '12AssistStreakCount': 0,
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

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject: any = { ...buildValidChallenges() };

		let result: any = Validators.ChallengesValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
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

	// Aucun champ de ChallengesDTO n'a de raffinement Zod au-delà de `z.number()` : seul un type
	// JS invalide (scénario non typable) peut faire échouer ce DTO à l'exécution.
	test('Using an untyped JSON object with a string instead of a number, invalid data', () => {
		const jsonObject: any = buildValidChallenges();
		jsonObject.kda = 'not-a-number';

		let result = Validators.ChallengesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

function buildValidParticipant(): Interfaces.IParticipantDTO_v5 {
	return {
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
		missions: buildValidMissions(),
		neutralMinionsKilled: 0, needVisionPings: 0, nexusKills: 0, nexusTakedowns: 0, nexusLost: 0,
		objectivesStolen: 0, objectivesStolenAssists: 0, onMyWayPings: 0, participantId: 1,
		playerScore0: 0, playerScore1: 0, playerScore2: 0, playerScore3: 0,
		playerScore4: 0, playerScore5: 0, playerScore6: 0, playerScore7: 0,
		playerScore8: 0, playerScore9: 0, playerScore10: 0, playerScore11: 0,
		pentaKills: 0,
		perks: buildValidPerks(),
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
}

describe('Has a valid ParticipantDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject: any = { ...buildValidParticipant() };

		let result: any = Validators.MatchParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidParticipant();

		let result: any = Validators.MatchParticipantValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ParticipantDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: any = { ...buildValidParticipant(), puuid: 'tooShort' };

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	// 'tooShort' reste un `string` valide pour `tsc` : seul `.length(78)` le rejette à l'exécution.
	test('Using a typed JSON object with a too-short puuid, invalid data', () => {
		const jsonObject: Interfaces.IParticipantDTO_v5 = { ...buildValidParticipant(), puuid: 'tooShort' };

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

	test('Using an untyped JSON object with a puuid typed as a number, invalid data', () => {
		const jsonObject: any = { puuid: 123456 };

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('not a string');
	});

	test('Using an untyped JSON object with a missing puuid, invalid data', () => {
		const jsonObject: any = {};

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('puuid is required');
	});

	test('Using a typed JSON object with a non-integer kills, invalid data', () => {
		const jsonObject: Interfaces.IParticipantDTO_v5 = { ...buildValidParticipant(), kills: 5.5 };

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

	test('Using a typed JSON object with an invalid nested perks sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IParticipantDTO_v5 = {
			...buildValidParticipant(),
			perks: { ...buildValidPerks(), statPerks: { ...buildValidPerkStats(), defense: 1.5 } },
		};

		let result = Validators.MatchParticipantValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidInfo(): Interfaces.IInfoDTO_v5 {
	return {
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
		participants: [buildValidParticipant()],
		platformId: 'NA1',
		queueId: 420,
		teams: [buildValidTeam()],
		tournamentCode: '',
	};
}

describe('Has a valid InfoDTO - Validate using validator directly', () => {

	test('Using an untyped JSON object (no participants/teams), is valid', () => {
		const jsonObject = {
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

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object with nested participants/teams sub-entities, is valid', () => {
		const jsonObject = buildValidInfo();

		let result: any = Validators.InfoValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid InfoDTO - Validate using validator directly', () => {

	test('Using an untyped JSON object with a missing field, invalid data', () => {
		const jsonObject: any = { ...buildValidInfo() };
		delete jsonObject.gameId;

		let result = Validators.InfoValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a typed JSON object with a non-integer mapId, invalid data', () => {
		const jsonObject: Interfaces.IInfoDTO_v5 = { ...buildValidInfo(), mapId: 11.5 };

		let result = Validators.InfoValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

	test('Using a typed JSON object with an invalid nested participant sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IInfoDTO_v5 = {
			...buildValidInfo(),
			participants: [{ ...buildValidParticipant(), puuid: 'tooShort' }],
		};

		let result = Validators.InfoValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid MatchDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			metadata: {
				dataVersion: '2',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: {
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
			},
		};

		let result: any = Validators.MatchValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object with nested participants/teams sub-entities, is valid', () => {
		const jsonObject: Interfaces.IMatchDTO_v5 = {
			metadata: buildValidMetadata(),
			info: buildValidInfo(),
		};

		let result: any = Validators.MatchValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid MatchDTO - Validate using validator', () => {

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

		let result = Validators.MatchValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a typed JSON object with an invalid nested metadata sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IMatchDTO_v5 = {
			metadata: { ...buildValidMetadata(), participants: [] },
			info: buildValidInfo(),
		};
		delete (jsonObject.metadata as any).dataVersion;

		let result = Validators.MatchValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid ReplayDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			total: 2,
			matchFileURLs: ['https://replay.example.com/match1.rofl', 'https://replay.example.com/match2.rofl'],
		};

		let result: any = Validators.ReplayValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject: Interfaces.IReplayDTO_v5 = {
			total: 0,
			matchFileURLs: [],
		};

		let result: any = Validators.ReplayValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ReplayDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a string instead of a number for total, invalid data', () => {
		const jsonObject: any = { total: 'two', matchFileURLs: [] };

		let result = Validators.ReplayValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a typed JSON object with a non-integer total, invalid data', () => {
		const jsonObject: Interfaces.IReplayDTO_v5 = { total: 2.5, matchFileURLs: [] };

		let result = Validators.ReplayValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid MatchIds - Validate using validator', () => {

	test('Using an untyped raw array of string (List[string]), is valid', () => {
		const jsonObject = ['NA1_1234567890', 'NA1_1234567891'];

		let result: any = Validators.MatchIdsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed raw array of string (List[string]), is valid', () => {
		const jsonObject: Interfaces.IMatchIds_v5 = ['NA1_1234567890', 'NA1_1234567891'];

		let result: any = Validators.MatchIdsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid MatchIds - Validate using validator', () => {

	test('Using an object wrapping matchIds instead of a raw array, invalid data', () => {
		const jsonObject: any = { matchIds: ['NA1_1234567890'] };

		let result = Validators.MatchIdsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

function buildValidPosition(): Interfaces.IPositionDTO_v5 {
	return { x: 100, y: 200 };
}

function buildValidChampionStats(): Interfaces.IChampionStatsDTO_v5 {
	return {
		abilityHaste: 0, abilityPower: 0, armor: 0, armorPen: 0, armorPenPercent: 0,
		attackDamage: 0, attackSpeed: 0, bonusArmorPenPercent: 0, bonusMagicPenPercent: 0,
		ccReduction: 0, cooldownReduction: 0, health: 500, healthMax: 500, healthRegen: 0,
		lifesteal: 0, magicPen: 0, magicPenPercent: 0, magicResist: 0, movementSpeed: 340,
		omnivamp: 0, physicalVamp: 0, power: 0, powerMax: 0, powerRegen: 0, spellVamp: 0,
	};
}

function buildValidDamageStats(): Interfaces.IDamageStatsDTO_v5 {
	return {
		magicDamageDone: 0, magicDamageDoneToChampions: 0, magicDamageTaken: 0,
		physicalDamageDone: 0, physicalDamageDoneToChampions: 0, physicalDamageTaken: 0,
		totalDamageDone: 0, totalDamageDoneToChampions: 0, totalDamageTaken: 0,
		trueDamageDone: 0, trueDamageDoneToChampions: 0, trueDamageTaken: 0,
	};
}

function buildValidParticipantFrame(participantId: number): Interfaces.IParticipantFrameDTO_v5 {
	return {
		championStats: buildValidChampionStats(),
		currentGold: 500,
		damageStats: buildValidDamageStats(),
		goldPerSecond: 0,
		jungleMinionsKilled: 0,
		level: 1,
		minionsKilled: 0,
		participantId,
		position: buildValidPosition(),
		timeEnemySpentControlled: 0,
		totalGold: 500,
		xp: 0,
	};
}

describe('Has a valid PositionDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = { x: 100, y: 200 };

		let result: any = Validators.PositionValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		let result: any = Validators.PositionValidator.validate(buildValidPosition());

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PositionDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a missing field, invalid data', () => {
		let result = Validators.PositionValidator.validate({ x: 1 });

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a typed JSON object with a non-integer x, invalid data', () => {
		const jsonObject: Interfaces.IPositionDTO_v5 = { ...buildValidPosition(), x: 1.5 };

		let result = Validators.PositionValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid ChampionStatsDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject: any = { ...buildValidChampionStats() };

		let result: any = Validators.ChampionStatsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		let result: any = Validators.ChampionStatsValidator.validate(buildValidChampionStats());

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ChampionStatsDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer health, invalid data', () => {
		const jsonObject: Interfaces.IChampionStatsDTO_v5 = { ...buildValidChampionStats(), health: 500.5 };

		let result = Validators.ChampionStatsValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid DamageStatsDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject: any = { ...buildValidDamageStats() };

		let result: any = Validators.DamageStatsValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		let result: any = Validators.DamageStatsValidator.validate(buildValidDamageStats());

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid DamageStatsDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer magicDamageDone, invalid data', () => {
		const jsonObject: Interfaces.IDamageStatsDTO_v5 = { ...buildValidDamageStats(), magicDamageDone: 0.5 };

		let result = Validators.DamageStatsValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid ParticipantFrameDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject: any = { ...buildValidParticipantFrame(1) };

		let result: any = Validators.ParticipantFrameValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		let result: any = Validators.ParticipantFrameValidator.validate(buildValidParticipantFrame(1));

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ParticipantFrameDTO - Validate using validator', () => {

	test('Using a typed JSON object with an invalid nested position sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IParticipantFrameDTO_v5 = {
			...buildValidParticipantFrame(1),
			position: { ...buildValidPosition(), x: 100.5 },
		};

		let result = Validators.ParticipantFrameValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid ParticipantFramesDTO - Validate using validator', () => {

	test('Using an untyped map keyed by participantId, is valid', () => {
		const jsonObject = {
			1: buildValidParticipantFrame(1),
			2: buildValidParticipantFrame(2),
		};

		let result: any = Validators.ParticipantFramesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed map keyed by participantId, is valid', () => {
		const jsonObject: Interfaces.IParticipantFramesDTO_v5 = {
			1: buildValidParticipantFrame(1),
			2: buildValidParticipantFrame(2),
		};

		let result: any = Validators.ParticipantFramesValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ParticipantFramesDTO - Validate using validator', () => {

	test('Using a typed map with an invalid nested frame sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IParticipantFramesDTO_v5 = {
			1: { ...buildValidParticipantFrame(1), level: 1.5 },
		};

		let result = Validators.ParticipantFramesValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidEventsTimeLine(): Interfaces.IEventsTimeLineDTO_v5 {
	return {
		timestamp: 0n,
		realTimestamp: 1700000000000n,
		type: 'GAME_START',
	};
}

describe('Has a valid EventsTimeLineDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			timestamp: 0n,
			realTimestamp: 1700000000000n,
			type: 'GAME_START',
		};

		let result: any = Validators.EventsTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidEventsTimeLine();

		let result: any = Validators.EventsTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid EventsTimeLineDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a number instead of a bigint for timestamp, invalid data', () => {
		const jsonObject: any = { ...buildValidEventsTimeLine(), timestamp: 0 };

		let result = Validators.EventsTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

function buildValidFramesTimeLine(): Interfaces.IFramesTimeLineDTO_v5 {
	return {
		events: [buildValidEventsTimeLine()],
		participantFrames: { 1: buildValidParticipantFrame(1) },
		timestamp: 0,
	};
}

describe('Has a valid FramesTimeLineDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject: any = { ...buildValidFramesTimeLine() };

		let result: any = Validators.FramesTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidFramesTimeLine();

		let result: any = Validators.FramesTimeLineValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid FramesTimeLineDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer timestamp, invalid data', () => {
		const jsonObject: Interfaces.IFramesTimeLineDTO_v5 = { ...buildValidFramesTimeLine(), timestamp: 0.5 };

		let result = Validators.FramesTimeLineValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid ParticipantTimeLineDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = { participantId: 1, puuid: validPuuid };

		let result: any = Validators.ParticipantTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject: Interfaces.IParticipantTimeLineDTO_v5 = {
			participantId: 1,
			puuid: validPuuid,
		};

		let result: any = Validators.ParticipantTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ParticipantTimeLineDTO - Validate using validator', () => {

	test('Using a typed JSON object with a non-integer participantId, invalid data', () => {
		const jsonObject: Interfaces.IParticipantTimeLineDTO_v5 = { participantId: 1.5, puuid: validPuuid };

		let result = Validators.ParticipantTimeLineValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

function buildValidMetadataTimeLine(): Interfaces.IMetadataTimeLineDTO_v5 {
	return {
		dataVersion: '2',
		matchId: 'NA1_1234567890',
		participants: [validPuuid],
	};
}

describe('Has a valid MetadataTimeLineDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			dataVersion: '2',
			matchId: 'NA1_1234567890',
			participants: [validPuuid],
		};

		let result: any = Validators.MetadataTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidMetadataTimeLine();

		let result: any = Validators.MetadataTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid MetadataTimeLineDTO - Validate using validator', () => {

	test('Using an untyped JSON object with a missing field, invalid data', () => {
		const jsonObject = { dataVersion: '2', matchId: 'NA1_1234567890' };

		let result = Validators.MetadataTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

function buildValidInfoTimeLine(): Interfaces.IInfoTimeLineDTO_v5 {
	return {
		endOfGameResult: 'GameComplete',
		frameInterval: 60000n,
		gameId: 1234567890n,
		participants: [{ participantId: 1, puuid: validPuuid }],
		frames: [buildValidFramesTimeLine()],
	};
}

describe('Has a valid InfoTimeLineDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject: any = { ...buildValidInfoTimeLine() };

		let result: any = Validators.InfoTimeLineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject = buildValidInfoTimeLine();

		let result: any = Validators.InfoTimeLineValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid InfoTimeLineDTO - Validate using validator', () => {

	test('Using a typed JSON object with an invalid nested participant sub-entity, invalid data', () => {
		const jsonObject: Interfaces.IInfoTimeLineDTO_v5 = {
			...buildValidInfoTimeLine(),
			participants: [{ participantId: 1.5, puuid: validPuuid }],
		};

		let result = Validators.InfoTimeLineValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});

describe('Has a valid TimelineDTO - Validate using validator', () => {

	test('Using an untyped JSON object, is valid', () => {
		const jsonObject = {
			metadata: {
				dataVersion: '2',
				matchId: 'NA1_1234567890',
				participants: [validPuuid],
			},
			info: {
				endOfGameResult: 'GameComplete',
				frameInterval: 60000n,
				gameId: 1234567890n,
				participants: [{ participantId: 1, puuid: validPuuid }],
				frames: [
					{
						events: [{ timestamp: 0n, realTimestamp: 1700000000000n, type: 'GAME_START' }],
						participantFrames: { 1: buildValidParticipantFrame(1) },
						timestamp: 0,
					},
				],
			},
		};

		let result: any = Validators.TimelineValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object, is valid', () => {
		const jsonObject: Interfaces.ITimelineDTO_v5 = {
			metadata: buildValidMetadataTimeLine(),
			info: buildValidInfoTimeLine(),
		};

		let result: any = Validators.TimelineValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TimelineDTO - Validate using validator', () => {

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject: any = {
			metadata: { dataVersion: '2', matchId: 'NA1_1234567890', participants: [validPuuid] },
			info: {} as any,
			unknownField: 'nope',
		};

		let result = Validators.TimelineValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using a typed JSON object with an invalid nested info sub-entity, invalid data', () => {
		const jsonObject: Interfaces.ITimelineDTO_v5 = {
			metadata: buildValidMetadataTimeLine(),
			info: { ...buildValidInfoTimeLine(), frameInterval: 60000n },
		};
		(jsonObject.info as any).gameId = 'not-a-bigint';

		let result = Validators.TimelineValidator.validate(jsonObject);

		expect(result.success).toBe(false);
	});

});
