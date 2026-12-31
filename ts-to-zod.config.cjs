/**
  * ts-to-zod configuration.
  *
  * Ce fichier DOIT rester à la racine du repo : ts-to-zod résout "input"/"output" relativement au
  * cwd du processus qui l'exécute (join(process.cwd(), input)), pas à l'emplacement de ce fichier.
  * Il faut donc lancer "ts-to-zod" depuis la racine pour que ces chemins soient valides.
  *
  * `skipValidation: true` sur une entrée : limitation CONFIRMÉE (empiriquement, pas seulement
  * documentée) de `ts-to-zod` lui-même — son étape de validation interne ne résout AUCUNE référence
  * de type importée d'un autre fichier (enum ou simple type alias, en union ou non), et la marque
  * à tort "optionnelle". Ce n'est pas un défaut de nos interfaces ni de Zod : vérifié via
  * `tsc --strict` que `z.nativeEnum(Declarations.X)` (écrit à la main dans le schéma) satisfait bien
  * `z.ZodType<Interfaces.Y>` quand l'interface référence `Declarations.X`. Voir
  * `documentation/plan/plan-generation-zod-2026-12-21.md` pour le détail de la reproduction et le lien
  * vers les issues GitHub `ts-to-zod` (#140/#203/#204/#239). `scripts/generate-zod.cjs` lit ce champ
  * pour exclure ces entrées de la passe de validation (le flag CLI --skipValidation est global et
  * ne respecte pas ce champ par entrée — contourné manuellement dans le script).
  *
  * @type {import("ts-to-zod").TsToZodConfig}
  */
 module.exports = [
  {
    "name": "AccountSchema",
    "input": "src/interface/Account/v1/IAccountDTO.ts",
    "output": "generate/schema/Account/v1/AccountSchema.zod.ts",
    // puuid/gameName/tagLine référencent Declarations.Puuid/GameName/TagLine (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "AccountRegionSchema",
    "input": "src/interface/Account/v1/IAccountRegionDTO.ts",
    "output": "generate/schema/Account/v1/AccountRegionSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "ActiveShardSchema",
    "input": "src/interface/Account/v1/IActiveShardDTO.ts",
    "output": "generate/schema/Account/v1/ActiveShardSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "ChampionInfoSchema",
    "input": "src/interface/Champion/v3/IChampionInfo.ts",
    "output": "generate/schema/Champion/v3/ChampionInfoSchema.zod.ts"
  },
  {
    "name": "ChampionMasterySchema",
    "input": "src/interface/ChampionMastery/v4/IChampionMasteryDTO.ts",
    "output": "generate/schema/ChampionMastery/v4/ChampionMasterySchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "NextSeasonMilestonesSchema",
    "input": "src/interface/ChampionMastery/v4/INextSeasonMilestonesDTO.ts",
    "output": "generate/schema/ChampionMastery/v4/NextSeasonMilestonesSchema.zod.ts"
  },
  {
    "name": "RewardConfigSchema",
    "input": "src/interface/ChampionMastery/v4/IRewardConfigDTO.ts",
    "output": "generate/schema/ChampionMastery/v4/RewardConfigSchema.zod.ts"
  },
  {
    "name": "PlayerSchema",
    "input": "src/interface/Clash/v1/IPlayerDTO.ts",
    "output": "generate/schema/Clash/v1/PlayerSchema.zod.ts",
    // puuid/position/role référencent Declarations.Puuid/ClashPosition/ClashRole (type/enum importés) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "Clash_TeamSchema",
    "input": "src/interface/Clash/v1/ITeamDTO.ts",
    "output": "generate/schema/Clash/v1/TeamSchema.zod.ts"
  },
  {
    "name": "TournamentSchema",
    "input": "src/interface/Clash/v1/ITournamentDTO.ts",
    "output": "generate/schema/Clash/v1/TournamentSchema.zod.ts"
  },
  {
    "name": "TournamentPhaseSchema",
    "input": "src/interface/Clash/v1/ITournamentPhaseDTO.ts",
    "output": "generate/schema/Clash/v1/TournamentPhaseSchema.zod.ts"
  },
  {
    "name": "BannedChampion_GlobalSchema",
    "input": "src/interface/Common/IBannedChampion_Global.ts",
    "output": "generate/schema/Common/BannedChampion_GlobalSchema.zod.ts"
  },
  {
    "name": "Content_GlobalSchema",
    "input": "src/interface/Common/IContentDTO_Global.ts",
    "output": "generate/schema/Common/Content_GlobalSchema.zod.ts"
  },
  {
    "name": "CurrentGameInfo_GlobalSchema",
    "input": "src/interface/Common/ICurrentGameInfo_Global.ts",
    "output": "generate/schema/Common/CurrentGameInfo_GlobalSchema.zod.ts",
    // gameType/gameMode référencent Declarations.GameType/GameMode (enum importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "CurrentGameParticipant_GlobalSchema",
    "input": "src/interface/Common/ICurrentGameParticipant_Global.ts",
    "output": "generate/schema/Common/CurrentGameParticipant_GlobalSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "FeaturedGameInfo_GlobalSchema",
    "input": "src/interface/Common/IFeaturedGameInfo_Global.ts",
    "output": "generate/schema/Common/FeaturedGameInfo_GlobalSchema.zod.ts",
    // gameMode/gameType référencent Declarations.GameMode/GameType (enum importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "FeaturedGames_GlobalSchema",
    "input": "src/interface/Common/IFeaturedGames_Global.ts",
    "output": "generate/schema/Common/FeaturedGames_GlobalSchema.zod.ts"
  },
  {
    "name": "GameCustomizationObject_GlobalSchema",
    "input": "src/interface/Common/IGameCustomizationObject_Global.ts",
    "output": "generate/schema/Common/GameCustomizationObject_GlobalSchema.zod.ts"
  },
  {
    "name": "LeagueEntry_GlobalSchema",
    "input": "src/interface/Common/ILeagueEntryDTO_Global.ts",
    "output": "generate/schema/Common/LeagueEntry_GlobalSchema.zod.ts",
    // puuid/queueType référencent Declarations.Puuid/QueueType (type/enum importés) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "MiniSeries_GlobalSchema",
    "input": "src/interface/Common/IMiniSeriesDTO_Global.ts",
    "output": "generate/schema/Common/MiniSeries_GlobalSchema.zod.ts"
  },
  {
    "name": "Observer_GlobalSchema",
    "input": "src/interface/Common/IObserver_Global.ts",
    "output": "generate/schema/Common/Observer_GlobalSchema.zod.ts"
  },
  {
    "name": "Participant_GlobalSchema",
    "input": "src/interface/Common/IParticipant_Global.ts",
    "output": "generate/schema/Common/Participant_GlobalSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "Perks_GlobalSchema",
    "input": "src/interface/Common/IPerks_Global.ts",
    "output": "generate/schema/Common/Perks_GlobalSchema.zod.ts"
  },
  {
    "name": "PlatformData_GlobalSchema",
    "input": "src/interface/Common/IPlatformDataDTO_Global.ts",
    "output": "generate/schema/Common/PlatformData_GlobalSchema.zod.ts"
  },
  {
    "name": "Status_GlobalSchema",
    "input": "src/interface/Common/IStatusDTO_Global.ts",
    "output": "generate/schema/Common/Status_GlobalSchema.zod.ts",
    // maintenance_status/incident_severity/platforms référencent des enum importés : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "Summoner_GlobalSchema",
    "input": "src/interface/Common/ISummonerDTO_Global.ts",
    "output": "generate/schema/Common/Summoner_GlobalSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "Update_GlobalSchema",
    "input": "src/interface/Common/IUpdateDTO_Global.ts",
    "output": "generate/schema/Common/Update_GlobalSchema.zod.ts",
    // publish_locations référence Declarations.PublishLocations (enum importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "League_LeagueItemSchema",
    "input": "src/interface/League/v4/ILeagueItemDTO.ts",
    "output": "generate/schema/League/v4/LeagueItemSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "League_LeagueListSchema",
    "input": "src/interface/League/v4/ILeagueListDTO.ts",
    "output": "generate/schema/League/v4/LeagueListSchema.zod.ts"
  },
  {
    "name": "ApexPlayerInfoSchema",
    "input": "src/interface/LOL_Challenges/v1/IApexPlayerInfoDTO.ts",
    "output": "generate/schema/LOL_Challenges/v1/ApexPlayerInfoSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "ChallengeConfigInfoSchema",
    "input": "src/interface/LOL_Challenges/v1/IChallengeConfigInfoDTO.ts",
    "output": "generate/schema/LOL_Challenges/v1/ChallengeConfigInfoSchema.zod.ts",
    // state/tracking référencent Declarations.State/Tracking (enum importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "ChallengesTypeSchema",
    "input": "src/interface/LOL_Challenges/v1/IChallengesType.ts",
    "output": "generate/schema/LOL_Challenges/v1/ChallengesTypeSchema.zod.ts"
  },
  {
    "name": "PlayerInfoSchema",
    "input": "src/interface/LOL_Challenges/v1/IPlayerInfoDTO.ts",
    "output": "generate/schema/LOL_Challenges/v1/PlayerInfoSchema.zod.ts"
  },
  {
    "name": "BanSchema",
    "input": "src/interface/Match/v5/IBanDTO.ts",
    "output": "generate/schema/Match/v5/BanSchema.zod.ts"
  },
  {
    "name": "ChallengesSchema",
    "input": "src/interface/Match/v5/IChallengesDTO.ts",
    "output": "generate/schema/Match/v5/ChallengesSchema.zod.ts"
  },
  {
    "name": "ChampionStatsSchema",
    "input": "src/interface/Match/v5/IChampionStatsDTO.ts",
    "output": "generate/schema/Match/v5/ChampionStatsSchema.zod.ts"
  },
  {
    "name": "DamageStatsSchema",
    "input": "src/interface/Match/v5/IDamageStatsDTO.ts",
    "output": "generate/schema/Match/v5/DamageStatsSchema.zod.ts"
  },
  {
    "name": "EventsTimeLineSchema",
    "input": "src/interface/Match/v5/IEventsTimeLineDTO.ts",
    "output": "generate/schema/Match/v5/EventsTimeLineSchema.zod.ts"
  },
  {
    "name": "FramesTimeLineSchema",
    "input": "src/interface/Match/v5/IFramesTimeLineDTO.ts",
    "output": "generate/schema/Match/v5/FramesTimeLineSchema.zod.ts"
  },
  {
    "name": "Match_InfoSchema",
    "input": "src/interface/Match/v5/IInfoDTO.ts",
    "output": "generate/schema/Match/v5/InfoSchema.zod.ts",
    // gameMode/gameType référencent Declarations.GameMode/GameType (enum importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "InfoTimeLineSchema",
    "input": "src/interface/Match/v5/IInfoTimeLineDTO.ts",
    "output": "generate/schema/Match/v5/InfoTimeLineSchema.zod.ts"
  },
  {
    "name": "Match_MatchSchema",
    "input": "src/interface/Match/v5/IMatchDTO.ts",
    "output": "generate/schema/Match/v5/MatchSchema.zod.ts"
  },
  {
    "name": "MatchIdsSchema",
    "input": "src/interface/Match/v5/IMatchIds.ts",
    "output": "generate/schema/Match/v5/MatchIdsSchema.zod.ts"
  },
  {
    "name": "Match_MetadataSchema",
    "input": "src/interface/Match/v5/IMetadataDTO.ts",
    "output": "generate/schema/Match/v5/MetadataSchema.zod.ts"
  },
  {
    "name": "MetadataTimeLineSchema",
    "input": "src/interface/Match/v5/IMetadataTimeLineDTO.ts",
    "output": "generate/schema/Match/v5/MetadataTimeLineSchema.zod.ts"
  },
  {
    "name": "MissionsSchema",
    "input": "src/interface/Match/v5/IMissionsDTO.ts",
    "output": "generate/schema/Match/v5/MissionsSchema.zod.ts"
  },
  {
    "name": "ObjectiveSchema",
    "input": "src/interface/Match/v5/IObjectiveDTO.ts",
    "output": "generate/schema/Match/v5/ObjectiveSchema.zod.ts"
  },
  {
    "name": "ObjectivesSchema",
    "input": "src/interface/Match/v5/IObjectivesDTO.ts",
    "output": "generate/schema/Match/v5/ObjectivesSchema.zod.ts"
  },
  {
    "name": "Match_ParticipantSchema",
    "input": "src/interface/Match/v5/IParticipantDTO.ts",
    "output": "generate/schema/Match/v5/ParticipantSchema.zod.ts",
    // puuid/championTransform référencent Declarations.Puuid/KaynChampionTransform (type/enum importés) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "ParticipantFrameSchema",
    "input": "src/interface/Match/v5/IParticipantFrameDTO.ts",
    "output": "generate/schema/Match/v5/ParticipantFrameSchema.zod.ts"
  },
  {
    "name": "ParticipantFramesSchema",
    "input": "src/interface/Match/v5/IParticipantFramesDTO.ts",
    "output": "generate/schema/Match/v5/ParticipantFramesSchema.zod.ts"
  },
  {
    "name": "ParticipantTimeLineSchema",
    "input": "src/interface/Match/v5/IParticipantTimeLineDTO.ts",
    "output": "generate/schema/Match/v5/ParticipantTimeLineSchema.zod.ts"
  },
  {
    "name": "PerksSchema",
    "input": "src/interface/Match/v5/IPerksDTO.ts",
    "output": "generate/schema/Match/v5/PerksSchema.zod.ts"
  },
  {
    "name": "PerkStatsSchema",
    "input": "src/interface/Match/v5/IPerkStatsDTO.ts",
    "output": "generate/schema/Match/v5/PerkStatsSchema.zod.ts"
  },
  {
    "name": "PerkStyleSchema",
    "input": "src/interface/Match/v5/IPerkStyleDTO.ts",
    "output": "generate/schema/Match/v5/PerkStyleSchema.zod.ts"
  },
  {
    "name": "PerkStyleSelectionSchema",
    "input": "src/interface/Match/v5/IPerkStyleSelectionDTO.ts",
    "output": "generate/schema/Match/v5/PerkStyleSelectionSchema.zod.ts"
  },
  {
    "name": "PositionSchema",
    "input": "src/interface/Match/v5/IPositionDTO.ts",
    "output": "generate/schema/Match/v5/PositionSchema.zod.ts"
  },
  {
    "name": "ReplaySchema",
    "input": "src/interface/Match/v5/IReplayDTO.ts",
    "output": "generate/schema/Match/v5/ReplaySchema.zod.ts"
  },
  {
    "name": "Match_TeamSchema",
    "input": "src/interface/Match/v5/ITeamDTO.ts",
    "output": "generate/schema/Match/v5/TeamSchema.zod.ts"
  },
  {
    "name": "TimelineSchema",
    "input": "src/interface/Match/v5/ITimelineDTO.ts",
    "output": "generate/schema/Match/v5/TimelineSchema.zod.ts"
  },
  {
    "name": "CurrentGameParticipantSchema",
    "input": "src/interface/Spectactor/v4/ICurrentGameParticipant.ts",
    "output": "generate/schema/Spectactor/v4/CurrentGameParticipantSchema.zod.ts"
  },
  {
    "name": "Spectactor_ParticipantSchema",
    "input": "src/interface/Spectactor/v4/IParticipant.ts",
    "output": "generate/schema/Spectactor/v4/ParticipantSchema.zod.ts"
  },
  {
    "name": "LeagueEntrySchema",
    "input": "src/interface/TFT_League/v1/ILeagueEntryDTO.ts",
    "output": "generate/schema/TFT_League/v1/LeagueEntrySchema.zod.ts",
    // puuid/queueType (hérité de Common.ILeagueEntryDTO_Global) référencent Declarations.Puuid/QueueType (type/enum importés) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "TFT_League_LeagueItemSchema",
    "input": "src/interface/TFT_League/v1/ILeagueItemDTO.ts",
    "output": "generate/schema/TFT_League/v1/LeagueItemSchema.zod.ts"
  },
  {
    "name": "TFT_League_LeagueListSchema",
    "input": "src/interface/TFT_League/v1/ILeagueListDTO.ts",
    "output": "generate/schema/TFT_League/v1/LeagueListSchema.zod.ts"
  },
  {
    "name": "CompanionSchema",
    "input": "src/interface/TFT_Match/v1/ICompanionDTO.ts",
    "output": "generate/schema/TFT_Match/v1/CompanionSchema.zod.ts"
  },
  {
    "name": "TFT_Match_InfoSchema",
    "input": "src/interface/TFT_Match/v1/IInfoDTO.ts",
    "output": "generate/schema/TFT_Match/v1/InfoSchema.zod.ts"
  },
  {
    "name": "TFT_Match_MatchSchema",
    "input": "src/interface/TFT_Match/v1/IMatchDTO.ts",
    "output": "generate/schema/TFT_Match/v1/MatchSchema.zod.ts"
  },
  {
    "name": "TFT_Match_MetadataSchema",
    "input": "src/interface/TFT_Match/v1/IMetadataDTO.ts",
    "output": "generate/schema/TFT_Match/v1/MetadataSchema.zod.ts"
  },
  {
    "name": "TFT_Match_ParticipantSchema",
    "input": "src/interface/TFT_Match/v1/IParticipantDTO.ts",
    "output": "generate/schema/TFT_Match/v1/ParticipantSchema.zod.ts",
    // puuid référence Declarations.Puuid (type importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "TraitSchema",
    "input": "src/interface/TFT_Match/v1/ITraitDTO.ts",
    "output": "generate/schema/TFT_Match/v1/TraitSchema.zod.ts",
    // style référence Declarations.TraitStyle (enum importé) : voir note en tête de fichier.
    "skipValidation": true
  },
  {
    "name": "UnitSchema",
    "input": "src/interface/TFT_Match/v1/IUnitDTO.ts",
    "output": "generate/schema/TFT_Match/v1/UnitSchema.zod.ts"
  }
];
 