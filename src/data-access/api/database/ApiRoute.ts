/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

import {
  AddSamplesToDispatchRequestDto,
  AllSamples,
  AltCode,
  AltCodeControllerFindAllParamsOrderEnum,
  AltInt,
  AltIntControllerFindAllParamsOrderEnum,
  AltStyle,
  AltStyleControllerFindAllParamsOrderEnum,
  ApplicationLog,
  ApplicationLogControllerFindAllParamsOrderEnum,
  ApprovalStatus,
  ApprovalStatusControllerFindAllParamsOrderEnum,
  Assay,
  AssayBatch,
  AssayBatchControllerFindAllParamsOrderEnum,
  AssayBatchDetail,
  AssayBatchDetailControllerFindAllParamsOrderEnum,
  AssayBatchStatus,
  AssayBatchStatusControllerFindAllParamsOrderEnum,
  AssayBatchStatusLog,
  AssayBatchStatusLogControllerFindAllParamsOrderEnum,
  AssayClassification,
  AssayClassificationControllerFindAllParamsOrderEnum,
  AssayControllerFindAllParamsOrderEnum,
  AssayDispatchGroup,
  AssayDispatchGroupControllerFindAllParamsOrderEnum,
  AssayElement,
  AssayElementControllerFindAllParamsOrderEnum,
  AssayElementGroup,
  AssayElementGroupControllerFindAllParamsOrderEnum,
  AssayLab,
  AssayLabControllerFindAllParamsOrderEnum,
  AssayLabElementAlias,
  AssayLabElementAliasControllerFindAllParamsOrderEnum,
  AssayLabMethod,
  AssayLabMethodControllerFindAllParamsOrderEnum,
  AssayMethodGeneric,
  AssayMethodGenericControllerFindAllParamsOrderEnum,
  AutoAssayActionTypes,
  AutoAssayActionTypesControllerFindAllParamsOrderEnum,
  AutoAssayImportRuleTypes,
  AutoAssayImportRuleTypesControllerFindAllParamsOrderEnum,
  AutoAssayQaqcType,
  AutoAssayQaqcTypeControllerFindAllParamsOrderEnum,
  AvailableTransitionsDto,
  Backfill,
  BackfillControllerFindAllParamsOrderEnum,
  BitType,
  BitTypeControllerFindAllParamsOrderEnum,
  BulkUpsertDynamicDto,
  Casing,
  CasingClass,
  CasingClassControllerFindAllParamsOrderEnum,
  CasingControllerFindAllParamsOrderEnum,
  CasingSize,
  CasingSizeControllerFindAllParamsOrderEnum,
  ClastComp,
  ClastCompControllerFindAllParamsOrderEnum,
  ClastDistribution,
  ClastDistributionControllerFindAllParamsOrderEnum,
  CodingSystem,
  CodingSystemControllerFindAllParamsOrderEnum,
  Collar,
  CollarControllerFindAllParamsOrderEnum,
  CollarCoordinateSurveyLog,
  CollarCoordinateSurveyLogControllerFindAllParamsOrderEnum,
  CollarHistory,
  CollarHistoryControllerFindAllParamsOrderEnum,
  CollarType,
  CollarTypeControllerFindAllParamsOrderEnum,
  ColourCode,
  ColourCodeControllerFindAllParamsOrderEnum,
  ColourTone,
  ColourToneControllerFindAllParamsOrderEnum,
  Comment,
  CommentControllerFindAllParamsOrderEnum,
  Company,
  CompanyControllerFindAllParamsOrderEnum,
  CompanyType,
  CompanyTypeControllerFindAllParamsOrderEnum,
  Compgrp,
  CompgrpControllerFindAllParamsOrderEnum,
  Config,
  ConfigControllerFindAllParamsOrderEnum,
  ConsignmentDepot,
  ConsignmentDepotControllerFindAllParamsOrderEnum,
  ContactRelation,
  ContactRelationControllerFindAllParamsOrderEnum,
  Contamination,
  ContaminationControllerFindAllParamsOrderEnum,
  ContractActivityLogStatus,
  ContractActivityLogStatusControllerFindAllParamsOrderEnum,
  ContractItemClassification,
  ContractItemClassificationControllerFindAllParamsOrderEnum,
  ContractType,
  ContractTypeControllerFindAllParamsOrderEnum,
  CoordinateType,
  CoordinateTypeControllerFindAllParamsOrderEnum,
  CoreDiameter,
  CoreDiameterControllerFindAllParamsOrderEnum,
  CoreQuality,
  CoreQualityControllerFindAllParamsOrderEnum,
  CoreRecoveryRun,
  CoreRecoveryRunControllerFindAllParamsOrderEnum,
  CoreRecoveryRunLog,
  CoreRecoveryRunLogControllerFindAllParamsOrderEnum,
  CostCodeReportType,
  CostCodeReportTypeControllerFindAllParamsOrderEnum,
  CostCodes,
  CostCodesControllerFindAllParamsOrderEnum,
  Country,
  CountryControllerFindAllParamsOrderEnum,
  CreateAltCodeDto,
  CreateAltIntDto,
  CreateAltStyleDto,
  CreateApplicationLogDto,
  CreateApprovalStatusDto,
  CreateAssayBatchDetailDto,
  CreateAssayBatchDto,
  CreateAssayBatchStatusDto,
  CreateAssayBatchStatusLogDto,
  CreateAssayClassificationDto,
  CreateAssayDispatchGroupDto,
  CreateAssayDto,
  CreateAssayElementDto,
  CreateAssayElementGroupDto,
  CreateAssayLabDto,
  CreateAssayLabElementAliasDto,
  CreateAssayLabMethodDto,
  CreateAssayMethodGenericDto,
  CreateAutoAssayActionTypesDto,
  CreateAutoAssayImportRuleTypesDto,
  CreateAutoAssayQaqcTypeDto,
  CreateBackfillDto,
  CreateBitTypeDto,
  CreateCasingClassDto,
  CreateCasingDto,
  CreateCasingSizeDto,
  CreateClastCompDto,
  CreateClastDistributionDto,
  CreateCodingSystemDto,
  CreateCollarCoordinateSurveyLogDto,
  CreateCollarDto,
  CreateCollarHistoryDto,
  CreateCollarTypeDto,
  CreateColourCodeDto,
  CreateColourToneDto,
  CreateCommentDto,
  CreateCompanyDto,
  CreateCompanyTypeDto,
  CreateCompgrpDto,
  CreateConfigDto,
  CreateConsignmentDepotDto,
  CreateContactRelationDto,
  CreateContaminationDto,
  CreateContractActivityLogStatusDto,
  CreateContractItemClassificationDto,
  CreateContractTypeDto,
  CreateCoordinateTypeDto,
  CreateCoreDiameterDto,
  CreateCoreQualityDto,
  CreateCoreRecoveryRunDto,
  CreateCoreRecoveryRunLogDto,
  CreateCostCodeReportTypeDto,
  CreateCostCodesDto,
  CreateCountryDto,
  CreateCurrencyCodeDto,
  CreateCycloneCleaningDto,
  CreateCycloneCleaningLogDto,
  CreateDepartmentDto,
  CreateDispatchPrefixDto,
  CreateDispatchPulpStatusDto,
  CreateDispatchStatusDto,
  CreateDomainCodeDto,
  CreateDownHoleSurveyMethodDto,
  CreateDrillMethodDto,
  CreateDrillMethodLogDto,
  CreateDrillPatternCodeDto,
  CreateDrillPatternDto,
  CreateDrillPatternTypeDto,
  CreateDrillPlanDto,
  CreateDrillPlanStatusDto,
  CreateDrillPlanStatusHistoryDto,
  CreateDrillProgramDto,
  CreateDrillSizeDto,
  CreateDrillTypeDto,
  CreateDynamicRecordDto,
  CreateEntityTypeDto,
  CreateEventCodeDto,
  CreateFacingDirectionDto,
  CreateFailureTypeDto,
  CreateFaultIdDto,
  CreateFractureCountAlignmentDto,
  CreateFractureCountDto,
  CreateFractureCountEmboitementDto,
  CreateFractureCountLineQualityDto,
  CreateFractureCountLogDto,
  CreateFractureStyleDto,
  CreateGeologyCombinedDto,
  CreateGeologyCombinedLogDto,
  CreateGeomorphologyDto,
  CreateGeotFfRatingDto,
  CreateGeotHardnessDto,
  CreateGeotIrsRatingDto,
  CreateGeotJaDto,
  CreateGeotJnDto,
  CreateGeotJrDto,
  CreateGeotJwDto,
  CreateGeotMacroRoughnessDto,
  CreateGeotMatrixDto,
  CreateGeotMicroRoughnessDto,
  CreateGeotPersistenceDto,
  CreateGeotRockMassDomainDto,
  CreateGeotRockStrengthFailureModeDto,
  CreateGeotRockStrengthPostTestConditionDto,
  CreateGeotRockSupportDto,
  CreateGeotSrfDto,
  CreateGeotStrengthDto,
  CreateGeotStrengthFailureModeDto,
  CreateGeotStrengthTestTypeDto,
  CreateGlvc3TSourceDto,
  CreateGlvcDto,
  CreateGridDto,
  CreateGroundWaterIndicationDto,
  CreateGroutTypeDto,
  CreateHoleDiameterDto,
  CreateHoleDto,
  CreateHoleNameDto,
  CreateHoleNmPrefixDto,
  CreateHolePurposeDetailDto,
  CreateHolePurposeDto,
  CreateHoleStatusDto,
  CreateHoleTypeDto,
  CreateIncidentActionDto,
  CreateIncidentSeverityDto,
  CreateIncidentTypeDto,
  CreateInstrumentDto,
  CreateInstrumentTypeDto,
  CreateIntactRockStrengthDto,
  CreateIntensityDto,
  CreateKinematicIndicatorDto,
  CreateLabDispatchDto,
  CreateLabDispatchRequestDto,
  CreateLabDispatchResponseDto,
  CreateLeaseStatusDto,
  CreateLineamentTypeDto,
  CreateLithGrainsizeDto,
  CreateLithologyDto,
  CreateLithRegOvptDto,
  CreateLithTextureDto,
  CreateLodeCodeDto,
  CreateLoggingEventDto,
  CreateLoggingEventTypeDto,
  CreateLookUpNormalizationDto,
  CreateMachineryClassificationDto,
  CreateMachineryDto,
  CreateMachineryStatusClassificationDto,
  CreateMagIntDto,
  CreateMagSusDto,
  CreateMagSusFactorDto,
  CreateMagSusLogDto,
  CreateMapSheetDto,
  CreateMapSurfaceDto,
  CreateMatrixCompDto,
  CreateMeetingTypeDto,
  CreateMeshSizeDto,
  CreateMetaDataDto,
  CreateMetaDataLogDto,
  CreateMetamorphicGradeDto,
  CreateMinCodeDto,
  CreateMinIntDto,
  CreateMinPotentialDto,
  CreateMinStyleDto,
  CreateMonthsDto,
  CreateMovementSenseDto,
  CreateNotificationDto,
  CreateOpenJointSetsDto,
  CreateOrganizationDto,
  CreateOrientationPositionDto,
  CreateOrientationQualityDto,
  CreateOrientationTypeDto,
  CreateOxidationDto,
  CreateOxidationStyleDto,
  CreateParageneticStageDto,
  CreateParentCodeDto,
  CreatePersonDto,
  CreatePersonTypeDto,
  CreatePetrologyTypeDto,
  CreatePhaseDto,
  CreatePhotoClassificationDto,
  CreatePhotoLocationTypeDto,
  CreatePhotoTypeDto,
  CreatePickListDto,
  CreatePickListUserDto,
  CreatePickListValueDto,
  CreatePitDto,
  CreatePivotedAssayResultsDto,
  CreatePivotedXrfResultDto,
  CreatePlugMaterialDto,
  CreateProgramCodeDto,
  CreateProgramTypeDto,
  CreateProjectDto,
  CreateProspectDto,
  CreateProtolithCodeDto,
  CreateProvenanceDto,
  CreatePtSampleDto,
  CreatePtSampleQcDto,
  CreatePtSiteTypeDto,
  CreateQcAnalysisTypeDto,
  CreateQcClassificationDto,
  CreateQcFilteredsetDto,
  CreateQcGradeRangeDto,
  CreateQcGroupDto,
  CreateQcInsertionRuleDto,
  CreateQcInsertionRuleStandardSequenceDto,
  CreateQcReferenceDto,
  CreateQcReferenceTypeDto,
  CreateQcReferenceValueDto,
  CreateQcReferenceValueTypeDto,
  CreateQcRuleDto,
  CreateQcStatisticalLimitsDto,
  CreateQcTypeDto,
  CreateRegionDto,
  CreateRelogDto,
  CreateReportingClassificationDto,
  CreateReportingDatePeriodDto,
  CreateReportingTypeDto,
  CreateRigSetupDto,
  CreateRigTypeDto,
  CreateRockMassFabricDto,
  CreateRockMechanicDto,
  CreateRockMechanicLogDto,
  CreateRockQualityDesignationDto,
  CreateRockQualityDesignationLogDto,
  CreateRowStatusDto,
  CreateSampleClassificationDto,
  CreateSampleConditionDto,
  CreateSampleDispatchDto,
  CreateSampleDto,
  CreateSampleIndexDto,
  CreateSampleMethodDto,
  CreateSamplePackingTypeDto,
  CreateSampleQcDto,
  CreateSampleRegisterDto,
  CreateSampleTestTypeDto,
  CreateSampleTypeDto,
  CreateSectionDto,
  CreateSectionVersionDto,
  CreateSgDryMethodDto,
  CreateSgMethodDto,
  CreateShearAspectDto,
  CreateShearDto,
  CreateShearLogDto,
  CreateShiftDto,
  CreateSiteMonitoringTypeDto,
  CreateSitePrepDto,
  CreateSoilHorizonDto,
  CreateSpecificGravityPtDto,
  CreateSpecificGravityPtLogDto,
  CreateStandardSampleDto,
  CreateStandardSampleQcDto,
  CreateStandardSampleSourceTypeDto,
  CreateStorageActivityDto,
  CreateStorageLocationDto,
  CreateStratigraphyDto,
  CreateStructAngleSetDto,
  CreateStructClassDto,
  CreateStructContinuityDto,
  CreateStructFillTextureDto,
  CreateStructFillThicknessDto,
  CreateStructFillTypeDto,
  CreateStructLineationTypeDto,
  CreateStructPlaneTypeDto,
  CreateStructPtMethodDto,
  CreateStructPtQualityDto,
  CreateStructRoughnessDto,
  CreateStructShapeDto,
  CreateStructSpacingDto,
  CreateStructTypeDto,
  CreateStructureDto,
  CreateStructureLogDto,
  CreateStructurePtLogDto,
  CreateStructWallContactTypeDto,
  CreateStructWallRockCompetencyDto,
  CreateStructZoneDto,
  CreateSubjRecDto,
  CreateSubTargetDto,
  CreateSurveyDto,
  CreateSurveyLogDto,
  CreateSurveyMethodDto,
  CreateSurveyReliabilityDto,
  CreateSynchStatusDto,
  CreateTargetCodeDto,
  CreateTargetDto,
  CreateTargetTypeDto,
  CreateTaskPriorityDto,
  CreateTaskStatusDto,
  CreateTaskTypeDto,
  CreateTemplateDto,
  CreateTenementDto,
  CreateTenementStatusDto,
  CreateTerrainDto,
  CreateUiAllSamplesDto,
  CreateUnitsDto,
  CreateUnitTypeDto,
  CreateUserDto,
  CreateUserStatusTypeDto,
  CreateValidationDto,
  CreateValidationErrorDto,
  CreateVegetationDto,
  CreateVeinCodeDto,
  CreateVeinStyleDto,
  CreateVeinTextureDto,
  CreateVergenceDto,
  CreateVwCollarDto,
  CreateVwDrillPlanDto,
  CreateVwQuickDrillHoleDto,
  CreateVwQuickDrillPlanDto,
  CreateWaterIntersectionTypeDto,
  CreateWaterQualityDto,
  CreateWeatheringDto,
  CreateWeathStyleDto,
  CreateXrfBagTypeDto,
  CreateXrfDto,
  CreateXrfHeaderDto,
  CreateXrfSampleDto,
  CreateXrfSampleQcDto,
  CreateXrfStandardSampleDto,
  CreateYoungingIndicatorDto,
  CreateZoneDto,
  CurrencyCode,
  CurrencyCodeControllerFindAllParamsOrderEnum,
  CycloneCleaning,
  CycloneCleaningControllerFindAllParamsOrderEnum,
  CycloneCleaningLog,
  CycloneCleaningLogControllerFindAllParamsOrderEnum,
  DeleteLabDispatchRequestDto,
  Department,
  DepartmentControllerFindAllParamsOrderEnum,
  DispatchPrefix,
  DispatchPrefixControllerFindAllParamsOrderEnum,
  DispatchPulpStatus,
  DispatchPulpStatusControllerFindAllParamsOrderEnum,
  DispatchStatus,
  DispatchStatusControllerFindAllParamsOrderEnum,
  DomainCode,
  DomainCodeControllerFindAllParamsOrderEnum,
  DownHoleSurveyMethod,
  DownHoleSurveyMethodControllerFindAllParamsOrderEnum,
  DrillMethod,
  DrillMethodControllerFindAllParamsOrderEnum,
  DrillMethodLog,
  DrillMethodLogControllerFindAllParamsOrderEnum,
  DrillPattern,
  DrillPatternCode,
  DrillPatternCodeControllerFindAllParamsOrderEnum,
  DrillPatternControllerFindAllParamsOrderEnum,
  DrillPatternType,
  DrillPatternTypeControllerFindAllParamsOrderEnum,
  DrillPlan,
  DrillPlanControllerFindAllParamsOrderEnum,
  DrillPlanStatus,
  DrillPlanStatusControllerFindAllParamsOrderEnum,
  DrillPlanStatusHistory,
  DrillPlanStatusHistoryBase,
  DrillPlanStatusHistoryControllerFindAllParamsOrderEnum,
  DrillProgram,
  DrillProgramControllerFindAllParamsOrderEnum,
  DrillSize,
  DrillSizeControllerFindAllParamsOrderEnum,
  DrillType,
  DrillTypeControllerFindAllParamsOrderEnum,
  DynamicCrudControllerFindAllParamsOrderEnum,
  EntityType,
  EntityTypeControllerFindAllParamsOrderEnum,
  EventCode,
  EventCodeControllerFindAllParamsOrderEnum,
  FacingDirection,
  FacingDirectionControllerFindAllParamsOrderEnum,
  FailureType,
  FailureTypeControllerFindAllParamsOrderEnum,
  FaultId,
  FaultIdControllerFindAllParamsOrderEnum,
  FractureCount,
  FractureCountAlignment,
  FractureCountAlignmentControllerFindAllParamsOrderEnum,
  FractureCountControllerFindAllParamsOrderEnum,
  FractureCountEmboitement,
  FractureCountEmboitementControllerFindAllParamsOrderEnum,
  FractureCountLineQuality,
  FractureCountLineQualityControllerFindAllParamsOrderEnum,
  FractureCountLog,
  FractureCountLogControllerFindAllParamsOrderEnum,
  FractureStyle,
  FractureStyleControllerFindAllParamsOrderEnum,
  GenerateDispatchNumberRequestDto,
  GenerateDispatchNumberResponseDto,
  GeologyCombined,
  GeologyCombinedControllerFindAllParamsOrderEnum,
  GeologyCombinedLog,
  GeologyCombinedLogControllerFindAllParamsOrderEnum,
  Geomorphology,
  GeomorphologyControllerFindAllParamsOrderEnum,
  GeotFfRating,
  GeotFfRatingControllerFindAllParamsOrderEnum,
  GeotHardness,
  GeotHardnessControllerFindAllParamsOrderEnum,
  GeotIrsRating,
  GeotIrsRatingControllerFindAllParamsOrderEnum,
  GeotJa,
  GeotJaControllerFindAllParamsOrderEnum,
  GeotJn,
  GeotJnControllerFindAllParamsOrderEnum,
  GeotJr,
  GeotJrControllerFindAllParamsOrderEnum,
  GeotJw,
  GeotJwControllerFindAllParamsOrderEnum,
  GeotMacroRoughness,
  GeotMacroRoughnessControllerFindAllParamsOrderEnum,
  GeotMatrix,
  GeotMatrixControllerFindAllParamsOrderEnum,
  GeotMicroRoughness,
  GeotMicroRoughnessControllerFindAllParamsOrderEnum,
  GeotPersistence,
  GeotPersistenceControllerFindAllParamsOrderEnum,
  GeotRockMassDomain,
  GeotRockMassDomainControllerFindAllParamsOrderEnum,
  GeotRockStrengthFailureMode,
  GeotRockStrengthFailureModeControllerFindAllParamsOrderEnum,
  GeotRockStrengthPostTestCondition,
  GeotRockStrengthPostTestConditionControllerFindAllParamsOrderEnum,
  GeotRockSupport,
  GeotRockSupportControllerFindAllParamsOrderEnum,
  GeotSrf,
  GeotSrfControllerFindAllParamsOrderEnum,
  GeotStrength,
  GeotStrengthControllerFindAllParamsOrderEnum,
  GeotStrengthFailureMode,
  GeotStrengthFailureModeControllerFindAllParamsOrderEnum,
  GeotStrengthTestType,
  GeotStrengthTestTypeControllerFindAllParamsOrderEnum,
  GetLabDispatchByCollarRequestDto,
  GetSamplesForDispatchRequestDto,
  Glvc,
  Glvc3TSource,
  Glvc3TSourceControllerFindAllParamsOrderEnum,
  GlvcControllerFindAllParamsOrderEnum,
  Grid,
  GridControllerFindAllParamsOrderEnum,
  GroundWaterIndication,
  GroundWaterIndicationControllerFindAllParamsOrderEnum,
  GroutType,
  GroutTypeControllerFindAllParamsOrderEnum,
  Hole,
  HoleControllerFindAllParamsOrderEnum,
  HoleDiameter,
  HoleDiameterControllerFindAllParamsOrderEnum,
  HoleName,
  HoleNameControllerFindAllParamsOrderEnum,
  HoleNmPrefix,
  HoleNmPrefixControllerFindAllParamsOrderEnum,
  HolePurpose,
  HolePurposeControllerFindAllParamsOrderEnum,
  HolePurposeDetail,
  HolePurposeDetailControllerFindAllParamsOrderEnum,
  HoleStatus,
  HoleStatusControllerFindAllParamsOrderEnum,
  HoleType,
  HoleTypeControllerFindAllParamsOrderEnum,
  IncidentAction,
  IncidentActionControllerFindAllParamsOrderEnum,
  IncidentSeverity,
  IncidentSeverityControllerFindAllParamsOrderEnum,
  IncidentType,
  IncidentTypeControllerFindAllParamsOrderEnum,
  Instrument,
  InstrumentControllerFindAllParamsOrderEnum,
  InstrumentType,
  InstrumentTypeControllerFindAllParamsOrderEnum,
  IntactRockStrength,
  IntactRockStrengthControllerFindAllParamsOrderEnum,
  Intensity,
  IntensityControllerFindAllParamsOrderEnum,
  KinematicIndicator,
  KinematicIndicatorControllerFindAllParamsOrderEnum,
  LabDispatch,
  LabDispatchControllerFindAllParamsOrderEnum,
  LeaseStatus,
  LeaseStatusControllerFindAllParamsOrderEnum,
  LineamentType,
  LineamentTypeControllerFindAllParamsOrderEnum,
  LithGrainsize,
  LithGrainsizeControllerFindAllParamsOrderEnum,
  Lithology,
  LithologyControllerFindAllParamsOrderEnum,
  LithRegOvpt,
  LithRegOvptControllerFindAllParamsOrderEnum,
  LithTexture,
  LithTextureControllerFindAllParamsOrderEnum,
  LodeCode,
  LodeCodeControllerFindAllParamsOrderEnum,
  LoggingEvent,
  LoggingEventControllerFindAllParamsOrderEnum,
  LoggingEventType,
  LoggingEventTypeControllerFindAllParamsOrderEnum,
  LoginDto,
  LoginResponseDto,
  LookUpNormalization,
  LookUpNormalizationControllerFindAllParamsOrderEnum,
  LookupTableResponse,
  Machinery,
  MachineryClassification,
  MachineryClassificationControllerFindAllParamsOrderEnum,
  MachineryControllerFindAllParamsOrderEnum,
  MachineryStatusClassification,
  MachineryStatusClassificationControllerFindAllParamsOrderEnum,
  MagInt,
  MagIntControllerFindAllParamsOrderEnum,
  MagSus,
  MagSusControllerFindAllParamsOrderEnum,
  MagSusFactor,
  MagSusFactorControllerFindAllParamsOrderEnum,
  MagSusLog,
  MagSusLogControllerFindAllParamsOrderEnum,
  MapSheet,
  MapSheetControllerFindAllParamsOrderEnum,
  MapSurface,
  MapSurfaceControllerFindAllParamsOrderEnum,
  MatrixComp,
  MatrixCompControllerFindAllParamsOrderEnum,
  MeetingType,
  MeetingTypeControllerFindAllParamsOrderEnum,
  MeshSize,
  MeshSizeControllerFindAllParamsOrderEnum,
  MetaData,
  MetaDataControllerFindAllParamsOrderEnum,
  MetaDataLog,
  MetaDataLogControllerFindAllParamsOrderEnum,
  MetamorphicGrade,
  MetamorphicGradeControllerFindAllParamsOrderEnum,
  MinCode,
  MinCodeControllerFindAllParamsOrderEnum,
  MinInt,
  MinIntControllerFindAllParamsOrderEnum,
  MinPotential,
  MinPotentialControllerFindAllParamsOrderEnum,
  MinStyle,
  MinStyleControllerFindAllParamsOrderEnum,
  Months,
  MonthsControllerFindAllParamsOrderEnum,
  MovementSense,
  MovementSenseControllerFindAllParamsOrderEnum,
  Notification,
  NotificationControllerFindAllParamsOrderEnum,
  NotificationResponseDto,
  OpenJointSets,
  OpenJointSetsControllerFindAllParamsOrderEnum,
  Organization,
  OrganizationControllerFindAllParamsOrderEnum,
  OrientationPosition,
  OrientationPositionControllerFindAllParamsOrderEnum,
  OrientationQuality,
  OrientationQualityControllerFindAllParamsOrderEnum,
  OrientationType,
  OrientationTypeControllerFindAllParamsOrderEnum,
  Oxidation,
  OxidationControllerFindAllParamsOrderEnum,
  OxidationStyle,
  OxidationStyleControllerFindAllParamsOrderEnum,
  PageDto,
  ParageneticStage,
  ParageneticStageControllerFindAllParamsOrderEnum,
  ParentCode,
  ParentCodeControllerFindAllParamsOrderEnum,
  Person,
  PersonControllerFindAllParamsOrderEnum,
  PersonType,
  PersonTypeControllerFindAllParamsOrderEnum,
  PetrologyType,
  PetrologyTypeControllerFindAllParamsOrderEnum,
  Phase,
  PhaseControllerFindAllParamsOrderEnum,
  PhotoClassification,
  PhotoClassificationControllerFindAllParamsOrderEnum,
  PhotoLocationType,
  PhotoLocationTypeControllerFindAllParamsOrderEnum,
  PhotoType,
  PhotoTypeControllerFindAllParamsOrderEnum,
  PickList,
  PickListControllerFindAllParamsOrderEnum,
  PickListUser,
  PickListUserControllerFindAllParamsOrderEnum,
  PickListValue,
  PickListValueControllerFindAllParamsOrderEnum,
  Pit,
  PitControllerFindAllParamsOrderEnum,
  PivotedAssayResults,
  PivotedAssayResultsControllerFindAllParamsOrderEnum,
  PivotedXrfResult,
  PivotedXrfResultControllerFindAllParamsOrderEnum,
  PlugMaterial,
  PlugMaterialControllerFindAllParamsOrderEnum,
  ProgramCode,
  ProgramCodeControllerFindAllParamsOrderEnum,
  ProgramType,
  ProgramTypeControllerFindAllParamsOrderEnum,
  Project,
  ProjectControllerFindAllParamsOrderEnum,
  Prospect,
  ProspectControllerFindAllParamsOrderEnum,
  ProtolithCode,
  ProtolithCodeControllerFindAllParamsOrderEnum,
  Provenance,
  ProvenanceControllerFindAllParamsOrderEnum,
  PtSample,
  PtSampleControllerFindAllParamsOrderEnum,
  PtSampleQc,
  PtSampleQcControllerFindAllParamsOrderEnum,
  PtSiteType,
  PtSiteTypeControllerFindAllParamsOrderEnum,
  QcAnalysisType,
  QcAnalysisTypeControllerFindAllParamsOrderEnum,
  QcClassification,
  QcClassificationControllerFindAllParamsOrderEnum,
  QcFilteredset,
  QcFilteredsetControllerFindAllParamsOrderEnum,
  QcGradeRange,
  QcGradeRangeControllerFindAllParamsOrderEnum,
  QcGroup,
  QcGroupControllerFindAllParamsOrderEnum,
  QcInsertionRule,
  QcInsertionRuleControllerFindAllParamsOrderEnum,
  QcInsertionRuleStandardSequence,
  QcInsertionRuleStandardSequenceControllerFindAllParamsOrderEnum,
  QcReference,
  QcReferenceControllerFindAllParamsOrderEnum,
  QcReferenceType,
  QcReferenceTypeControllerFindAllParamsOrderEnum,
  QcReferenceValue,
  QcReferenceValueControllerFindAllParamsOrderEnum,
  QcReferenceValueType,
  QcReferenceValueTypeControllerFindAllParamsOrderEnum,
  QcRule,
  QcRuleControllerFindAllParamsOrderEnum,
  QcStatisticalLimits,
  QcStatisticalLimitsControllerFindAllParamsOrderEnum,
  QcType,
  QcTypeControllerFindAllParamsOrderEnum,
  ReadinessCheckResultDto,
  RefreshResponseDto,
  RefreshTokenDto,
  Region,
  RegionControllerFindAllParamsOrderEnum,
  RegisteredTablesResponseDto,
  Relog,
  RelogControllerFindAllParamsOrderEnum,
  ReportingClassification,
  ReportingClassificationControllerFindAllParamsOrderEnum,
  ReportingDatePeriod,
  ReportingDatePeriodControllerFindAllParamsOrderEnum,
  ReportingType,
  ReportingTypeControllerFindAllParamsOrderEnum,
  RigSetup,
  RigSetupControllerFindAllParamsOrderEnum,
  RigType,
  RigTypeControllerFindAllParamsOrderEnum,
  RockMassFabric,
  RockMassFabricControllerFindAllParamsOrderEnum,
  RockMechanic,
  RockMechanicControllerFindAllParamsOrderEnum,
  RockMechanicLog,
  RockMechanicLogControllerFindAllParamsOrderEnum,
  RockQualityDesignation,
  RockQualityDesignationControllerFindAllParamsOrderEnum,
  RockQualityDesignationLog,
  RockQualityDesignationLogControllerFindAllParamsOrderEnum,
  RowStatus,
  RowStatusControllerFindAllParamsOrderEnum,
  Sample,
  SampleClassification,
  SampleClassificationControllerFindAllParamsOrderEnum,
  SampleCondition,
  SampleConditionControllerFindAllParamsOrderEnum,
  SampleControllerFindAllParamsOrderEnum,
  SampleDispatch,
  SampleDispatchControllerFindAllParamsOrderEnum,
  SampleIndex,
  SampleIndexControllerFindAllParamsOrderEnum,
  SampleMethod,
  SampleMethodControllerFindAllParamsOrderEnum,
  SamplePackingType,
  SamplePackingTypeControllerFindAllParamsOrderEnum,
  SampleQc,
  SampleQcControllerFindAllParamsOrderEnum,
  SampleRegister,
  SampleRegisterControllerFindAllParamsOrderEnum,
  SamplesAllControllerFindAllParamsOrderEnum,
  SampleTestType,
  SampleTestTypeControllerFindAllParamsOrderEnum,
  SampleType,
  SampleTypeControllerFindAllParamsOrderEnum,
  Section,
  SectionControllerFindAllParamsOrderEnum,
  SectionVersion,
  SectionVersionControllerFindAllParamsOrderEnum,
  SectionVersionDto,
  SgDryMethod,
  SgDryMethodControllerFindAllParamsOrderEnum,
  SgMethod,
  SgMethodControllerFindAllParamsOrderEnum,
  Shear,
  ShearAspect,
  ShearAspectControllerFindAllParamsOrderEnum,
  ShearControllerFindAllParamsOrderEnum,
  ShearLog,
  ShearLogControllerFindAllParamsOrderEnum,
  Shift,
  ShiftControllerFindAllParamsOrderEnum,
  SiteMonitoringType,
  SiteMonitoringTypeControllerFindAllParamsOrderEnum,
  SitePrep,
  SitePrepControllerFindAllParamsOrderEnum,
  SoilHorizon,
  SoilHorizonControllerFindAllParamsOrderEnum,
  SpCalculateDuplicateRsd,
  SpCalculateDuplicateRsdControllerFindAllParamsOrderEnum,
  SpecificGravityPt,
  SpecificGravityPtControllerFindAllParamsOrderEnum,
  SpecificGravityPtLog,
  SpecificGravityPtLogControllerFindAllParamsOrderEnum,
  SpGetGlobalChartsRequestDto,
  SpGetGlobalChartsResponseDto,
  SpGetGradeRange,
  SpGetGradeRangeControllerFindAllParamsOrderEnum,
  SpGetHoleValidation,
  SpGetHoleValidationControllerFindAllParamsOrderEnum,
  SpGetHoleValidationEnhanced,
  SpGetHoleValidationEnhancedControllerFindAllParamsOrderEnum,
  SpGetLabDispatchByCollar,
  SpGetSamplesForDispatch,
  SpGlobalDashboardRequestDto,
  SpGlobalDashboardResponseDto,
  StandardSample,
  StandardSampleControllerFindAllParamsOrderEnum,
  StandardSampleQc,
  StandardSampleQcControllerFindAllParamsOrderEnum,
  StandardSampleSourceType,
  StandardSampleSourceTypeControllerFindAllParamsOrderEnum,
  StorageActivity,
  StorageActivityControllerFindAllParamsOrderEnum,
  StorageLocation,
  StorageLocationControllerFindAllParamsOrderEnum,
  Stratigraphy,
  StratigraphyControllerFindAllParamsOrderEnum,
  StructAngleSet,
  StructAngleSetControllerFindAllParamsOrderEnum,
  StructClass,
  StructClassControllerFindAllParamsOrderEnum,
  StructContinuity,
  StructContinuityControllerFindAllParamsOrderEnum,
  StructFillTexture,
  StructFillTextureControllerFindAllParamsOrderEnum,
  StructFillThickness,
  StructFillThicknessControllerFindAllParamsOrderEnum,
  StructFillType,
  StructFillTypeControllerFindAllParamsOrderEnum,
  StructLineationType,
  StructLineationTypeControllerFindAllParamsOrderEnum,
  StructPlaneType,
  StructPlaneTypeControllerFindAllParamsOrderEnum,
  StructPtMethod,
  StructPtMethodControllerFindAllParamsOrderEnum,
  StructPtQuality,
  StructPtQualityControllerFindAllParamsOrderEnum,
  StructRoughness,
  StructRoughnessControllerFindAllParamsOrderEnum,
  StructShape,
  StructShapeControllerFindAllParamsOrderEnum,
  StructSpacing,
  StructSpacingControllerFindAllParamsOrderEnum,
  StructType,
  StructTypeControllerFindAllParamsOrderEnum,
  Structure,
  StructureControllerFindAllParamsOrderEnum,
  StructureLog,
  StructureLogControllerFindAllParamsOrderEnum,
  StructurePtLog,
  StructurePtLogControllerFindAllParamsOrderEnum,
  StructWallContactType,
  StructWallContactTypeControllerFindAllParamsOrderEnum,
  StructWallRockCompetency,
  StructWallRockCompetencyControllerFindAllParamsOrderEnum,
  StructZone,
  StructZoneControllerFindAllParamsOrderEnum,
  SubjRec,
  SubjRecControllerFindAllParamsOrderEnum,
  SubTarget,
  SubTargetControllerFindAllParamsOrderEnum,
  Survey,
  SurveyControllerFindAllParamsOrderEnum,
  SurveyLog,
  SurveyLogControllerFindAllAuditLogsParamsOrderEnum,
  SurveyLogControllerFindAllParamsOrderEnum,
  SurveyMethod,
  SurveyMethodControllerFindAllParamsOrderEnum,
  SurveyReliability,
  SurveyReliabilityControllerFindAllParamsOrderEnum,
  SynchStatus,
  SynchStatusControllerFindAllParamsOrderEnum,
  SyncRequestDto,
  SyncResponseDto,
  SyncRvControllerHealthStatusEnum,
  SyncRvRequestDto,
  SyncRvResponseDto,
  Target,
  TargetCode,
  TargetCodeControllerFindAllParamsOrderEnum,
  TargetControllerFindAllParamsOrderEnum,
  TargetType,
  TargetTypeControllerFindAllParamsOrderEnum,
  TaskPriority,
  TaskPriorityControllerFindAllParamsOrderEnum,
  TaskStatus,
  TaskStatusControllerFindAllParamsOrderEnum,
  TaskType,
  TaskTypeControllerFindAllParamsOrderEnum,
  Template,
  TemplateControllerFindAllParamsOrderEnum,
  Tenement,
  TenementControllerFindAllParamsOrderEnum,
  TenementStatus,
  TenementStatusControllerFindAllParamsOrderEnum,
  Terrain,
  TerrainControllerFindAllParamsOrderEnum,
  TransitionStatusDto,
  UiAllSamples,
  UiAllSamplesControllerFindAllParamsOrderEnum,
  UiDrillHole,
  UiDrillHoleControllerFindAllParamsOrderEnum,
  UiDrillPlan,
  UiDrillPlanBase,
  Units,
  UnitsControllerFindAllParamsOrderEnum,
  UnitType,
  UnitTypeControllerFindAllParamsOrderEnum,
  UpdateAllSamplesDto,
  UpdateAltCodeDto,
  UpdateAltIntDto,
  UpdateAltStyleDto,
  UpdateApplicationLogDto,
  UpdateApprovalStatusDto,
  UpdateAssayBatchDetailDto,
  UpdateAssayBatchDto,
  UpdateAssayBatchStatusDto,
  UpdateAssayBatchStatusLogDto,
  UpdateAssayClassificationDto,
  UpdateAssayDispatchGroupDto,
  UpdateAssayDto,
  UpdateAssayElementDto,
  UpdateAssayElementGroupDto,
  UpdateAssayLabDto,
  UpdateAssayLabElementAliasDto,
  UpdateAssayLabMethodDto,
  UpdateAssayMethodGenericDto,
  UpdateAutoAssayActionTypesDto,
  UpdateAutoAssayImportRuleTypesDto,
  UpdateAutoAssayQaqcTypeDto,
  UpdateBackfillDto,
  UpdateBitTypeDto,
  UpdateCasingClassDto,
  UpdateCasingDto,
  UpdateCasingSizeDto,
  UpdateClastCompDto,
  UpdateClastDistributionDto,
  UpdateCodingSystemDto,
  UpdateCollarCoordinateSurveyLogDto,
  UpdateCollarDto,
  UpdateCollarHistoryDto,
  UpdateCollarTypeDto,
  UpdateColourCodeDto,
  UpdateColourToneDto,
  UpdateCommentDto,
  UpdateCompanyDto,
  UpdateCompanyTypeDto,
  UpdateCompgrpDto,
  UpdateConfigDto,
  UpdateConsignmentDepotDto,
  UpdateContactRelationDto,
  UpdateContaminationDto,
  UpdateContractActivityLogStatusDto,
  UpdateContractItemClassificationDto,
  UpdateContractTypeDto,
  UpdateCoordinateTypeDto,
  UpdateCoreDiameterDto,
  UpdateCoreQualityDto,
  UpdateCoreRecoveryRunDto,
  UpdateCoreRecoveryRunLogDto,
  UpdateCostCodeReportTypeDto,
  UpdateCostCodesDto,
  UpdateCountryDto,
  UpdateCurrencyCodeDto,
  UpdateCycloneCleaningDto,
  UpdateCycloneCleaningLogDto,
  UpdateDepartmentDto,
  UpdateDispatchPrefixDto,
  UpdateDispatchPulpStatusDto,
  UpdateDispatchStatusDto,
  UpdateDomainCodeDto,
  UpdateDownHoleSurveyMethodDto,
  UpdateDrillMethodDto,
  UpdateDrillMethodLogDto,
  UpdateDrillPatternCodeDto,
  UpdateDrillPatternDto,
  UpdateDrillPatternTypeDto,
  UpdateDrillPlanStatusDto,
  UpdateDrillPlanStatusHistoryDto,
  UpdateDrillProgramDto,
  UpdateDrillSizeDto,
  UpdateDrillTypeDto,
  UpdateDynamicRecordDto,
  UpdateEntityTypeDto,
  UpdateEventCodeDto,
  UpdateFacingDirectionDto,
  UpdateFailureTypeDto,
  UpdateFaultIdDto,
  UpdateFractureCountAlignmentDto,
  UpdateFractureCountDto,
  UpdateFractureCountEmboitementDto,
  UpdateFractureCountLineQualityDto,
  UpdateFractureCountLogDto,
  UpdateFractureStyleDto,
  UpdateGeologyCombinedDto,
  UpdateGeologyCombinedLogDto,
  UpdateGeomorphologyDto,
  UpdateGeotFfRatingDto,
  UpdateGeotHardnessDto,
  UpdateGeotIrsRatingDto,
  UpdateGeotJaDto,
  UpdateGeotJnDto,
  UpdateGeotJrDto,
  UpdateGeotJwDto,
  UpdateGeotMacroRoughnessDto,
  UpdateGeotMatrixDto,
  UpdateGeotMicroRoughnessDto,
  UpdateGeotPersistenceDto,
  UpdateGeotRockMassDomainDto,
  UpdateGeotRockStrengthFailureModeDto,
  UpdateGeotRockStrengthPostTestConditionDto,
  UpdateGeotRockSupportDto,
  UpdateGeotSrfDto,
  UpdateGeotStrengthDto,
  UpdateGeotStrengthFailureModeDto,
  UpdateGeotStrengthTestTypeDto,
  UpdateGlvc3TSourceDto,
  UpdateGlvcDto,
  UpdateGridDto,
  UpdateGroundWaterIndicationDto,
  UpdateGroutTypeDto,
  UpdateHoleDiameterDto,
  UpdateHoleDto,
  UpdateHoleNameDto,
  UpdateHoleNmPrefixDto,
  UpdateHolePurposeDetailDto,
  UpdateHolePurposeDto,
  UpdateHoleStatusDto,
  UpdateHoleTypeDto,
  UpdateIncidentActionDto,
  UpdateIncidentSeverityDto,
  UpdateIncidentTypeDto,
  UpdateInstrumentDto,
  UpdateInstrumentTypeDto,
  UpdateIntactRockStrengthDto,
  UpdateIntensityDto,
  UpdateKinematicIndicatorDto,
  UpdateLabDispatchDto,
  UpdateLabDispatchStatusRequestDto,
  UpdateLabDispatchStatusResponseDto,
  UpdateLeaseStatusDto,
  UpdateLineamentTypeDto,
  UpdateLithGrainsizeDto,
  UpdateLithologyDto,
  UpdateLithRegOvptDto,
  UpdateLithTextureDto,
  UpdateLodeCodeDto,
  UpdateLoggingEventDto,
  UpdateLoggingEventTypeDto,
  UpdateLookUpNormalizationDto,
  UpdateMachineryClassificationDto,
  UpdateMachineryDto,
  UpdateMachineryStatusClassificationDto,
  UpdateMagIntDto,
  UpdateMagSusDto,
  UpdateMagSusFactorDto,
  UpdateMagSusLogDto,
  UpdateMapSheetDto,
  UpdateMapSurfaceDto,
  UpdateMatrixCompDto,
  UpdateMeetingTypeDto,
  UpdateMeshSizeDto,
  UpdateMetaDataDto,
  UpdateMetaDataLogDto,
  UpdateMetamorphicGradeDto,
  UpdateMinCodeDto,
  UpdateMinIntDto,
  UpdateMinPotentialDto,
  UpdateMinStyleDto,
  UpdateMonthsDto,
  UpdateMovementSenseDto,
  UpdateNotificationDto,
  UpdateOpenJointSetsDto,
  UpdateOrganizationDto,
  UpdateOrientationPositionDto,
  UpdateOrientationQualityDto,
  UpdateOrientationTypeDto,
  UpdateOxidationDto,
  UpdateOxidationStyleDto,
  UpdateParageneticStageDto,
  UpdateParentCodeDto,
  UpdatePersonDto,
  UpdatePersonTypeDto,
  UpdatePetrologyTypeDto,
  UpdatePhaseDto,
  UpdatePhotoClassificationDto,
  UpdatePhotoLocationTypeDto,
  UpdatePhotoTypeDto,
  UpdatePickListDto,
  UpdatePickListUserDto,
  UpdatePickListValueDto,
  UpdatePitDto,
  UpdatePivotedAssayResultsDto,
  UpdatePivotedXrfResultDto,
  UpdatePlugMaterialDto,
  UpdateProgramCodeDto,
  UpdateProgramTypeDto,
  UpdateProjectDto,
  UpdateProspectDto,
  UpdateProtolithCodeDto,
  UpdateProvenanceDto,
  UpdatePtSampleDto,
  UpdatePtSampleQcDto,
  UpdatePtSiteTypeDto,
  UpdateQcAnalysisTypeDto,
  UpdateQcClassificationDto,
  UpdateQcFilteredsetDto,
  UpdateQcGradeRangeDto,
  UpdateQcGroupDto,
  UpdateQcInsertionRuleDto,
  UpdateQcInsertionRuleStandardSequenceDto,
  UpdateQcReferenceDto,
  UpdateQcReferenceTypeDto,
  UpdateQcReferenceValueDto,
  UpdateQcReferenceValueTypeDto,
  UpdateQcRuleDto,
  UpdateQcStatisticalLimitsDto,
  UpdateQcTypeDto,
  UpdateRegionDto,
  UpdateRelogDto,
  UpdateReportingClassificationDto,
  UpdateReportingDatePeriodDto,
  UpdateReportingTypeDto,
  UpdateRigSetupDto,
  UpdateRigTypeDto,
  UpdateRockMassFabricDto,
  UpdateRockMechanicDto,
  UpdateRockMechanicLogDto,
  UpdateRockQualityDesignationDto,
  UpdateRockQualityDesignationLogDto,
  UpdateRowStatusDto,
  UpdateSampleClassificationDto,
  UpdateSampleConditionDto,
  UpdateSampleDispatchDto,
  UpdateSampleDto,
  UpdateSampleIndexDto,
  UpdateSampleMethodDto,
  UpdateSamplePackingTypeDto,
  UpdateSampleQcDto,
  UpdateSampleRegisterDto,
  UpdateSampleTestTypeDto,
  UpdateSampleTypeDto,
  UpdateSectionDto,
  UpdateSectionStatusDto,
  UpdateSectionVersionDto,
  UpdateSgDryMethodDto,
  UpdateSgMethodDto,
  UpdateShearAspectDto,
  UpdateShearDto,
  UpdateShearLogDto,
  UpdateShiftDto,
  UpdateSiteMonitoringTypeDto,
  UpdateSitePrepDto,
  UpdateSoilHorizonDto,
  UpdateSpecificGravityPtDto,
  UpdateSpecificGravityPtLogDto,
  UpdateStandardSampleDto,
  UpdateStandardSampleQcDto,
  UpdateStandardSampleSourceTypeDto,
  UpdateStorageActivityDto,
  UpdateStorageLocationDto,
  UpdateStratigraphyDto,
  UpdateStructAngleSetDto,
  UpdateStructClassDto,
  UpdateStructContinuityDto,
  UpdateStructFillTextureDto,
  UpdateStructFillThicknessDto,
  UpdateStructFillTypeDto,
  UpdateStructLineationTypeDto,
  UpdateStructPlaneTypeDto,
  UpdateStructPtMethodDto,
  UpdateStructPtQualityDto,
  UpdateStructRoughnessDto,
  UpdateStructShapeDto,
  UpdateStructSpacingDto,
  UpdateStructTypeDto,
  UpdateStructureDto,
  UpdateStructureLogDto,
  UpdateStructurePtLogDto,
  UpdateStructWallContactTypeDto,
  UpdateStructWallRockCompetencyDto,
  UpdateStructZoneDto,
  UpdateSubjRecDto,
  UpdateSubTargetDto,
  UpdateSurveyDto,
  UpdateSurveyLogDto,
  UpdateSurveyMethodDto,
  UpdateSurveyReliabilityDto,
  UpdateSynchStatusDto,
  UpdateTargetCodeDto,
  UpdateTargetDto,
  UpdateTargetTypeDto,
  UpdateTaskPriorityDto,
  UpdateTaskStatusDto,
  UpdateTaskTypeDto,
  UpdateTemplateDto,
  UpdateTenementDto,
  UpdateTenementStatusDto,
  UpdateTerrainDto,
  UpdateUiAllSamplesDto,
  UpdateUiDrillHoleDto,
  UpdateUnitsDto,
  UpdateUnitTypeDto,
  UpdateUserDto,
  UpdateUserStatusTypeDto,
  UpdateValidationDto,
  UpdateValidationErrorDto,
  UpdateVegetationDto,
  UpdateVeinCodeDto,
  UpdateVeinStyleDto,
  UpdateVeinTextureDto,
  UpdateVergenceDto,
  UpdateVwCollarDto,
  UpdateVwDrillPlanDto,
  UpdateVwQuickDrillHoleDto,
  UpdateVwQuickDrillPlanDto,
  UpdateWaterIntersectionTypeDto,
  UpdateWaterQualityDto,
  UpdateWeatheringDto,
  UpdateWeathStyleDto,
  UpdateXrfBagTypeDto,
  UpdateXrfDto,
  UpdateXrfHeaderDto,
  UpdateXrfSampleDto,
  UpdateXrfSampleQcDto,
  UpdateXrfStandardSampleDto,
  UpdateYoungingIndicatorDto,
  UpdateZoneDto,
  UpsertCollarDto,
  UpsertSurveyLogDto,
  User,
  UserControllerFindAllParamsOrderEnum,
  UserStatusType,
  UserStatusTypeControllerFindAllParamsOrderEnum,
  Validation,
  ValidationControllerFindAllParamsOrderEnum,
  ValidationError,
  ValidationErrorControllerFindAllParamsOrderEnum,
  Vegetation,
  VegetationControllerFindAllParamsOrderEnum,
  VeinCode,
  VeinCodeControllerFindAllParamsOrderEnum,
  VeinStyle,
  VeinStyleControllerFindAllParamsOrderEnum,
  VeinTexture,
  VeinTextureControllerFindAllParamsOrderEnum,
  Vergence,
  VergenceControllerFindAllParamsOrderEnum,
  VwCollar,
  VwCollarControllerFindAllParamsOrderEnum,
  VwDrillPlan,
  VwDrillPlanControllerFindAllParamsOrderEnum,
  VwQuickDrillHole,
  VwQuickDrillHoleControllerFindAllParamsOrderEnum,
  VwQuickDrillPlan,
  VwQuickDrillPlanControllerFindAllParamsOrderEnum,
  WaterIntersectionType,
  WaterIntersectionTypeControllerFindAllParamsOrderEnum,
  WaterQuality,
  WaterQualityControllerFindAllParamsOrderEnum,
  Weathering,
  WeatheringControllerFindAllParamsOrderEnum,
  WeathStyle,
  WeathStyleControllerFindAllParamsOrderEnum,
  Xrf,
  XrfBagType,
  XrfBagTypeControllerFindAllParamsOrderEnum,
  XrfControllerFindAllParamsOrderEnum,
  XrfHeader,
  XrfHeaderControllerFindAllParamsOrderEnum,
  XrfSample,
  XrfSampleControllerFindAllParamsOrderEnum,
  XrfSampleQc,
  XrfSampleQcControllerFindAllParamsOrderEnum,
  XrfStandardSample,
  XrfStandardSampleControllerFindAllParamsOrderEnum,
  YoungingIndicator,
  YoungingIndicatorControllerFindAllParamsOrderEnum,
  Zone,
  ZoneControllerFindAllParamsOrderEnum,
} from "./data-contracts";

export namespace Api {
  /**
   * No description
   * @tags user
   * @name UserControllerCreate
   * @summary Create a new user
   * @request POST:/api/v1/user
   * @secure
   */
  export namespace UserControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateUserDto;
    export type RequestHeaders = {};
    export type ResponseBody = User;
  }

  /**
   * No description
   * @tags user
   * @name UserControllerFindAll
   * @summary Get all users with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/user
   * @secure
   */
  export namespace UserControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: UserControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: User[];
    };
  }

  /**
   * No description
   * @tags user
   * @name UserControllerFindOne
   * @summary Get a user by id
   * @request GET:/api/v1/user/{id}
   * @secure
   */
  export namespace UserControllerFindOne {
    export type RequestParams = {
      /** UserId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = User;
  }

  /**
   * No description
   * @tags user
   * @name UserControllerUpdate
   * @summary Update a user
   * @request PUT:/api/v1/user/{id}
   * @secure
   */
  export namespace UserControllerUpdate {
    export type RequestParams = {
      /** UserId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserDto;
    export type RequestHeaders = {};
    export type ResponseBody = User;
  }

  /**
   * No description
   * @tags user
   * @name UserControllerRemove
   * @summary Delete a user
   * @request DELETE:/api/v1/user/{id}
   * @secure
   */
  export namespace UserControllerRemove {
    export type RequestParams = {
      /** UserId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags authentication
   * @name AuthControllerLogin
   * @summary Login with username and password
   * @request POST:/api/v1/auth/login
   */
  export namespace AuthControllerLogin {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = LoginDto;
    export type RequestHeaders = {};
    export type ResponseBody = LoginResponseDto;
  }

  /**
   * No description
   * @tags authentication
   * @name AuthControllerRefresh
   * @summary Refresh access token using refresh token
   * @request POST:/api/v1/auth/refresh
   */
  export namespace AuthControllerRefresh {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = RefreshTokenDto;
    export type RequestHeaders = {};
    export type ResponseBody = RefreshResponseDto;
  }

  /**
   * No description
   * @tags authentication
   * @name AuthControllerGetLookUpTable
   * @summary Get all LookUp tables from cache
   * @request GET:/api/v1/auth/lookup-table2
   * @secure
   */
  export namespace AuthControllerGetLookUpTable {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LookupTableResponse;
  }

  /**
   * No description
   * @tags authentication
   * @name AuthControllerGetLookUpTable2
   * @summary Get all LookUp tables from cache
   * @request GET:/api/v1/auth/lookup-table
   * @secure
   */
  export namespace AuthControllerGetLookUpTable2 {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags authentication
   * @name AuthControllerGetUserInfo
   * @summary Get current user information
   * @request GET:/api/v1/auth/user-info
   * @secure
   */
  export namespace AuthControllerGetUserInfo {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = {
      /** @example 1 */
      id?: number;
      /** @example "https://avatars.githubusercontent.com/u/47056890" */
      avatar?: string;
      /** @example "admin" */
      username?: string;
      /** @example "admin@example.com" */
      email?: string;
      /** @example "1234567890" */
      phoneNumber?: string;
      /** @example "manager" */
      description?: string;
      /** @example ["admin"] */
      roles?: string[];
    };
  }

  /**
   * No description
   * @tags holeNmPrefix
   * @name HoleNmPrefixControllerCreate
   * @summary Create a new holeNmPrefix
   * @request POST:/api/v1/hole-nm-prefix
   * @secure
   */
  export namespace HoleNmPrefixControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHoleNmPrefixDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleNmPrefix;
  }

  /**
   * No description
   * @tags holeNmPrefix
   * @name HoleNmPrefixControllerFindAll
   * @summary Get all holeNmPrefixs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole-nm-prefix
   * @secure
   */
  export namespace HoleNmPrefixControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HoleNmPrefixControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: HoleNmPrefix[];
    };
  }

  /**
   * No description
   * @tags holeNmPrefix
   * @name HoleNmPrefixControllerFindOne
   * @summary Get a holeNmPrefix by id
   * @request GET:/api/v1/hole-nm-prefix/{id}
   * @secure
   */
  export namespace HoleNmPrefixControllerFindOne {
    export type RequestParams = {
      /** HoleNmPrefixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = HoleNmPrefix;
  }

  /**
   * No description
   * @tags holeNmPrefix
   * @name HoleNmPrefixControllerUpdate
   * @summary Update a holeNmPrefix
   * @request PUT:/api/v1/hole-nm-prefix/{id}
   * @secure
   */
  export namespace HoleNmPrefixControllerUpdate {
    export type RequestParams = {
      /** HoleNmPrefixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHoleNmPrefixDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleNmPrefix;
  }

  /**
   * No description
   * @tags holeNmPrefix
   * @name HoleNmPrefixControllerRemove
   * @summary Delete a holeNmPrefix
   * @request DELETE:/api/v1/hole-nm-prefix/{id}
   * @secure
   */
  export namespace HoleNmPrefixControllerRemove {
    export type RequestParams = {
      /** HoleNmPrefixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags organization
   * @name OrganizationControllerCreate
   * @summary Create a new organization
   * @request POST:/api/v1/organization
   * @secure
   */
  export namespace OrganizationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOrganizationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Organization;
  }

  /**
   * No description
   * @tags organization
   * @name OrganizationControllerFindAll
   * @summary Get all organizations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/organization
   * @secure
   */
  export namespace OrganizationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: OrganizationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Organization[];
    };
  }

  /**
   * No description
   * @tags organization
   * @name OrganizationControllerFindOne
   * @summary Get a organization by id
   * @request GET:/api/v1/organization/{id}
   * @secure
   */
  export namespace OrganizationControllerFindOne {
    export type RequestParams = {
      /** OrganizationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Organization;
  }

  /**
   * No description
   * @tags organization
   * @name OrganizationControllerUpdate
   * @summary Update a organization
   * @request PUT:/api/v1/organization/{id}
   * @secure
   */
  export namespace OrganizationControllerUpdate {
    export type RequestParams = {
      /** OrganizationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOrganizationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Organization;
  }

  /**
   * No description
   * @tags organization
   * @name OrganizationControllerRemove
   * @summary Delete a organization
   * @request DELETE:/api/v1/organization/{id}
   * @secure
   */
  export namespace OrganizationControllerRemove {
    export type RequestParams = {
      /** OrganizationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags phase
   * @name PhaseControllerCreate
   * @summary Create a new phase
   * @request POST:/api/v1/phase
   * @secure
   */
  export namespace PhaseControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePhaseDto;
    export type RequestHeaders = {};
    export type ResponseBody = Phase;
  }

  /**
   * No description
   * @tags phase
   * @name PhaseControllerFindAll
   * @summary Get all phases with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/phase
   * @secure
   */
  export namespace PhaseControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PhaseControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Phase[];
    };
  }

  /**
   * No description
   * @tags phase
   * @name PhaseControllerFindOne
   * @summary Get a phase by id
   * @request GET:/api/v1/phase/{id}
   * @secure
   */
  export namespace PhaseControllerFindOne {
    export type RequestParams = {
      /** PhaseId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Phase;
  }

  /**
   * No description
   * @tags phase
   * @name PhaseControllerUpdate
   * @summary Update a phase
   * @request PUT:/api/v1/phase/{id}
   * @secure
   */
  export namespace PhaseControllerUpdate {
    export type RequestParams = {
      /** PhaseId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePhaseDto;
    export type RequestHeaders = {};
    export type ResponseBody = Phase;
  }

  /**
   * No description
   * @tags phase
   * @name PhaseControllerRemove
   * @summary Delete a phase
   * @request DELETE:/api/v1/phase/{id}
   * @secure
   */
  export namespace PhaseControllerRemove {
    export type RequestParams = {
      /** PhaseId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags pit
   * @name PitControllerCreate
   * @summary Create a new pit
   * @request POST:/api/v1/pit
   * @secure
   */
  export namespace PitControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePitDto;
    export type RequestHeaders = {};
    export type ResponseBody = Pit;
  }

  /**
   * No description
   * @tags pit
   * @name PitControllerFindAll
   * @summary Get all pits with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pit
   * @secure
   */
  export namespace PitControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PitControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Pit[];
    };
  }

  /**
   * No description
   * @tags pit
   * @name PitControllerFindOne
   * @summary Get a pit by id
   * @request GET:/api/v1/pit/{id}
   * @secure
   */
  export namespace PitControllerFindOne {
    export type RequestParams = {
      /** PitId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Pit;
  }

  /**
   * No description
   * @tags pit
   * @name PitControllerUpdate
   * @summary Update a pit
   * @request PUT:/api/v1/pit/{id}
   * @secure
   */
  export namespace PitControllerUpdate {
    export type RequestParams = {
      /** PitId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePitDto;
    export type RequestHeaders = {};
    export type ResponseBody = Pit;
  }

  /**
   * No description
   * @tags pit
   * @name PitControllerRemove
   * @summary Delete a pit
   * @request DELETE:/api/v1/pit/{id}
   * @secure
   */
  export namespace PitControllerRemove {
    export type RequestParams = {
      /** PitId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags project
   * @name ProjectControllerCreate
   * @summary Create a new project
   * @request POST:/api/v1/project
   * @secure
   */
  export namespace ProjectControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProjectDto;
    export type RequestHeaders = {};
    export type ResponseBody = Project;
  }

  /**
   * No description
   * @tags project
   * @name ProjectControllerFindAll
   * @summary Get all projects with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/project
   * @secure
   */
  export namespace ProjectControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ProjectControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Project[];
    };
  }

  /**
   * No description
   * @tags project
   * @name ProjectControllerFindOne
   * @summary Get a project by id
   * @request GET:/api/v1/project/{id}
   * @secure
   */
  export namespace ProjectControllerFindOne {
    export type RequestParams = {
      /** ProjectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Project;
  }

  /**
   * No description
   * @tags project
   * @name ProjectControllerUpdate
   * @summary Update a project
   * @request PUT:/api/v1/project/{id}
   * @secure
   */
  export namespace ProjectControllerUpdate {
    export type RequestParams = {
      /** ProjectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProjectDto;
    export type RequestHeaders = {};
    export type ResponseBody = Project;
  }

  /**
   * No description
   * @tags project
   * @name ProjectControllerRemove
   * @summary Delete a project
   * @request DELETE:/api/v1/project/{id}
   * @secure
   */
  export namespace ProjectControllerRemove {
    export type RequestParams = {
      /** ProjectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags prospect
   * @name ProspectControllerCreate
   * @summary Create a new prospect
   * @request POST:/api/v1/prospect
   * @secure
   */
  export namespace ProspectControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProspectDto;
    export type RequestHeaders = {};
    export type ResponseBody = Prospect;
  }

  /**
   * No description
   * @tags prospect
   * @name ProspectControllerFindAll
   * @summary Get all prospects with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/prospect
   * @secure
   */
  export namespace ProspectControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ProspectControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Prospect[];
    };
  }

  /**
   * No description
   * @tags prospect
   * @name ProspectControllerFindOne
   * @summary Get a prospect by id
   * @request GET:/api/v1/prospect/{id}
   * @secure
   */
  export namespace ProspectControllerFindOne {
    export type RequestParams = {
      /** ProspectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Prospect;
  }

  /**
   * No description
   * @tags prospect
   * @name ProspectControllerUpdate
   * @summary Update a prospect
   * @request PUT:/api/v1/prospect/{id}
   * @secure
   */
  export namespace ProspectControllerUpdate {
    export type RequestParams = {
      /** ProspectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProspectDto;
    export type RequestHeaders = {};
    export type ResponseBody = Prospect;
  }

  /**
   * No description
   * @tags prospect
   * @name ProspectControllerRemove
   * @summary Delete a prospect
   * @request DELETE:/api/v1/prospect/{id}
   * @secure
   */
  export namespace ProspectControllerRemove {
    export type RequestParams = {
      /** ProspectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags section
   * @name SectionControllerCreate
   * @summary Create a new section
   * @request POST:/api/v1/section
   * @secure
   */
  export namespace SectionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSectionDto;
    export type RequestHeaders = {};
    export type ResponseBody = Section;
  }

  /**
   * No description
   * @tags section
   * @name SectionControllerFindAll
   * @summary Get all sections with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/section
   * @secure
   */
  export namespace SectionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SectionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Section[];
    };
  }

  /**
   * No description
   * @tags section
   * @name SectionControllerFindOne
   * @summary Get a section by id
   * @request GET:/api/v1/section/{id}
   * @secure
   */
  export namespace SectionControllerFindOne {
    export type RequestParams = {
      /** SectionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Section;
  }

  /**
   * No description
   * @tags section
   * @name SectionControllerUpdate
   * @summary Update a section
   * @request PUT:/api/v1/section/{id}
   * @secure
   */
  export namespace SectionControllerUpdate {
    export type RequestParams = {
      /** SectionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSectionDto;
    export type RequestHeaders = {};
    export type ResponseBody = Section;
  }

  /**
   * No description
   * @tags section
   * @name SectionControllerRemove
   * @summary Delete a section
   * @request DELETE:/api/v1/section/{id}
   * @secure
   */
  export namespace SectionControllerRemove {
    export type RequestParams = {
      /** SectionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags subTarget
   * @name SubTargetControllerCreate
   * @summary Create a new subTarget
   * @request POST:/api/v1/sub-target
   * @secure
   */
  export namespace SubTargetControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSubTargetDto;
    export type RequestHeaders = {};
    export type ResponseBody = SubTarget;
  }

  /**
   * No description
   * @tags subTarget
   * @name SubTargetControllerFindAll
   * @summary Get all subTargets with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sub-target
   * @secure
   */
  export namespace SubTargetControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SubTargetControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SubTarget[];
    };
  }

  /**
   * No description
   * @tags subTarget
   * @name SubTargetControllerFindOne
   * @summary Get a subTarget by id
   * @request GET:/api/v1/sub-target/{id}
   * @secure
   */
  export namespace SubTargetControllerFindOne {
    export type RequestParams = {
      /** SubTargetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SubTarget;
  }

  /**
   * No description
   * @tags subTarget
   * @name SubTargetControllerUpdate
   * @summary Update a subTarget
   * @request PUT:/api/v1/sub-target/{id}
   * @secure
   */
  export namespace SubTargetControllerUpdate {
    export type RequestParams = {
      /** SubTargetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSubTargetDto;
    export type RequestHeaders = {};
    export type ResponseBody = SubTarget;
  }

  /**
   * No description
   * @tags subTarget
   * @name SubTargetControllerRemove
   * @summary Delete a subTarget
   * @request DELETE:/api/v1/sub-target/{id}
   * @secure
   */
  export namespace SubTargetControllerRemove {
    export type RequestParams = {
      /** SubTargetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags target
   * @name TargetControllerCreate
   * @summary Create a new target
   * @request POST:/api/v1/target
   * @secure
   */
  export namespace TargetControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTargetDto;
    export type RequestHeaders = {};
    export type ResponseBody = Target;
  }

  /**
   * No description
   * @tags target
   * @name TargetControllerFindAll
   * @summary Get all targets with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/target
   * @secure
   */
  export namespace TargetControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TargetControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Target[];
    };
  }

  /**
   * No description
   * @tags target
   * @name TargetControllerFindOne
   * @summary Get a target by id
   * @request GET:/api/v1/target/{id}
   * @secure
   */
  export namespace TargetControllerFindOne {
    export type RequestParams = {
      /** TargetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Target;
  }

  /**
   * No description
   * @tags target
   * @name TargetControllerUpdate
   * @summary Update a target
   * @request PUT:/api/v1/target/{id}
   * @secure
   */
  export namespace TargetControllerUpdate {
    export type RequestParams = {
      /** TargetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTargetDto;
    export type RequestHeaders = {};
    export type ResponseBody = Target;
  }

  /**
   * No description
   * @tags target
   * @name TargetControllerRemove
   * @summary Delete a target
   * @request DELETE:/api/v1/target/{id}
   * @secure
   */
  export namespace TargetControllerRemove {
    export type RequestParams = {
      /** TargetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags tenement
   * @name TenementControllerCreate
   * @summary Create a new tenement
   * @request POST:/api/v1/tenement
   * @secure
   */
  export namespace TenementControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTenementDto;
    export type RequestHeaders = {};
    export type ResponseBody = Tenement;
  }

  /**
   * No description
   * @tags tenement
   * @name TenementControllerFindAll
   * @summary Get all tenements with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/tenement
   * @secure
   */
  export namespace TenementControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TenementControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Tenement[];
    };
  }

  /**
   * No description
   * @tags tenement
   * @name TenementControllerFindOne
   * @summary Get a tenement by id
   * @request GET:/api/v1/tenement/{id}
   * @secure
   */
  export namespace TenementControllerFindOne {
    export type RequestParams = {
      /** TenementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Tenement;
  }

  /**
   * No description
   * @tags tenement
   * @name TenementControllerUpdate
   * @summary Update a tenement
   * @request PUT:/api/v1/tenement/{id}
   * @secure
   */
  export namespace TenementControllerUpdate {
    export type RequestParams = {
      /** TenementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTenementDto;
    export type RequestHeaders = {};
    export type ResponseBody = Tenement;
  }

  /**
   * No description
   * @tags tenement
   * @name TenementControllerRemove
   * @summary Delete a tenement
   * @request DELETE:/api/v1/tenement/{id}
   * @secure
   */
  export namespace TenementControllerRemove {
    export type RequestParams = {
      /** TenementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags zone
   * @name ZoneControllerCreate
   * @summary Create a new zone
   * @request POST:/api/v1/zone
   * @secure
   */
  export namespace ZoneControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateZoneDto;
    export type RequestHeaders = {};
    export type ResponseBody = Zone;
  }

  /**
   * No description
   * @tags zone
   * @name ZoneControllerFindAll
   * @summary Get all zones with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/zone
   * @secure
   */
  export namespace ZoneControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ZoneControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Zone[];
    };
  }

  /**
   * No description
   * @tags zone
   * @name ZoneControllerFindOne
   * @summary Get a zone by id
   * @request GET:/api/v1/zone/{id}
   * @secure
   */
  export namespace ZoneControllerFindOne {
    export type RequestParams = {
      /** ZoneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Zone;
  }

  /**
   * No description
   * @tags zone
   * @name ZoneControllerUpdate
   * @summary Update a zone
   * @request PUT:/api/v1/zone/{id}
   * @secure
   */
  export namespace ZoneControllerUpdate {
    export type RequestParams = {
      /** ZoneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateZoneDto;
    export type RequestHeaders = {};
    export type ResponseBody = Zone;
  }

  /**
   * No description
   * @tags zone
   * @name ZoneControllerRemove
   * @summary Delete a zone
   * @request DELETE:/api/v1/zone/{id}
   * @secure
   */
  export namespace ZoneControllerRemove {
    export type RequestParams = {
      /** ZoneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags collar
   * @name CollarControllerCreate
   * @summary Create a new collar
   * @request POST:/api/v1/collar
   * @secure
   */
  export namespace CollarControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCollarDto;
    export type RequestHeaders = {};
    export type ResponseBody = Collar;
  }

  /**
   * No description
   * @tags collar
   * @name CollarControllerFindAll
   * @summary Get all collars with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/collar
   * @secure
   */
  export namespace CollarControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CollarControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Collar[];
    };
  }

  /**
   * No description
   * @tags collar
   * @name CollarControllerFindOne
   * @summary Get a collar by id
   * @request GET:/api/v1/collar/{id}
   * @secure
   */
  export namespace CollarControllerFindOne {
    export type RequestParams = {
      /** CollarId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Collar;
  }

  /**
   * No description
   * @tags collar
   * @name CollarControllerUpdate
   * @summary Update a collar
   * @request PUT:/api/v1/collar/{id}
   * @secure
   */
  export namespace CollarControllerUpdate {
    export type RequestParams = {
      /** CollarId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCollarDto;
    export type RequestHeaders = {};
    export type ResponseBody = Collar;
  }

  /**
   * No description
   * @tags collar
   * @name CollarControllerRemove
   * @summary Delete a collar
   * @request DELETE:/api/v1/collar/{id}
   * @secure
   */
  export namespace CollarControllerRemove {
    export type RequestParams = {
      /** CollarId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags collar
   * @name CollarControllerUpsert
   * @summary Upsert Collar with LoggingEvent handling
   * @request POST:/api/v1/collar/upsert
   * @secure
   */
  export namespace CollarControllerUpsert {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpsertCollarDto;
    export type RequestHeaders = {};
    export type ResponseBody = Collar;
  }

  /**
   * @description Updates audit/action columns (RowStatus, ValidationStatus, ReportIncludeInd, ActiveInd, ValidationErrors) for all records in a specified section that belong to this drill hole. **Returns the actual updated section records**, not the Collar entity. Supports sections like: Sample, SurveyLog, GeologyCombinedLog, DrillMethod, RigSetup, and 25+ more. The update is performed in a transaction and audit fields (ModifiedBy, ModifiedOnDt) are automatically populated. **Example:** - PATCH /collar/A60FE3BC-AFF4-4D7D-9C29-0003DAD75E1B/section/sample/status - Body: { "RowStatus": 2, "ValidationStatus": 1, "ActiveInd": true } - Returns: Array of updated Sample records
   * @tags collar
   * @name CollarControllerUpdateSectionStatus
   * @summary Update status fields for section records
   * @request PATCH:/api/v1/collar/{id}/section/{sectionKey}/status
   * @secure
   */
  export namespace CollarControllerUpdateSectionStatus {
    export type RequestParams = {
      /** CollarId (UUID) */
      id: string;
      /**
       * Section name (e.g., Sample, SurveyLog, GeologyCombinedLog, DrillMethod, RigSetup)
       * @example "Sample"
       */
      sectionKey: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSectionStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = object[];
  }

  /**
   * No description
   * @tags collar
   * @name CollarControllerFindByCollarId
   * @summary Get all collars by CollarId with optional filtering and sorting
   * @request GET:/api/v1/collar/by-collar/{collarId}
   * @secure
   */
  export namespace CollarControllerFindByCollarId {
    export type RequestParams = {
      /** CollarId (UUID) */
      collarId: string;
    };
    export type RequestQuery = {
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Collar[];
  }

  /**
   * No description
   * @tags loggingEvent
   * @name LoggingEventControllerCreate
   * @summary Create a new loggingEvent
   * @request POST:/api/v1/logging-event
   * @secure
   */
  export namespace LoggingEventControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLoggingEventDto;
    export type RequestHeaders = {};
    export type ResponseBody = LoggingEvent;
  }

  /**
   * No description
   * @tags loggingEvent
   * @name LoggingEventControllerFindAll
   * @summary Get all loggingEvents with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/logging-event
   * @secure
   */
  export namespace LoggingEventControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LoggingEventControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LoggingEvent[];
    };
  }

  /**
   * No description
   * @tags loggingEvent
   * @name LoggingEventControllerFindOne
   * @summary Get a loggingEvent by id
   * @request GET:/api/v1/logging-event/{id}
   * @secure
   */
  export namespace LoggingEventControllerFindOne {
    export type RequestParams = {
      /** LoggingEventId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LoggingEvent;
  }

  /**
   * No description
   * @tags loggingEvent
   * @name LoggingEventControllerUpdate
   * @summary Update a loggingEvent
   * @request PUT:/api/v1/logging-event/{id}
   * @secure
   */
  export namespace LoggingEventControllerUpdate {
    export type RequestParams = {
      /** LoggingEventId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLoggingEventDto;
    export type RequestHeaders = {};
    export type ResponseBody = LoggingEvent;
  }

  /**
   * No description
   * @tags loggingEvent
   * @name LoggingEventControllerRemove
   * @summary Delete a loggingEvent
   * @request DELETE:/api/v1/logging-event/{id}
   * @secure
   */
  export namespace LoggingEventControllerRemove {
    export type RequestParams = {
      /** LoggingEventId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags collarCoordinateSurveyLog
   * @name CollarCoordinateSurveyLogControllerCreate
   * @summary Create a new collarCoordinateSurveyLog
   * @request POST:/api/v1/collar-coordinate-survey-log
   * @secure
   */
  export namespace CollarCoordinateSurveyLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCollarCoordinateSurveyLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = CollarCoordinateSurveyLog;
  }

  /**
   * No description
   * @tags collarCoordinateSurveyLog
   * @name CollarCoordinateSurveyLogControllerFindAll
   * @summary Get all collarCoordinateSurveyLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/collar-coordinate-survey-log
   * @secure
   */
  export namespace CollarCoordinateSurveyLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CollarCoordinateSurveyLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CollarCoordinateSurveyLog[];
    };
  }

  /**
   * No description
   * @tags collarCoordinateSurveyLog
   * @name CollarCoordinateSurveyLogControllerFindOne
   * @summary Get a collarCoordinateSurveyLog by id
   * @request GET:/api/v1/collar-coordinate-survey-log/{id}
   * @secure
   */
  export namespace CollarCoordinateSurveyLogControllerFindOne {
    export type RequestParams = {
      /** CollarCoordinateSurveyLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CollarCoordinateSurveyLog;
  }

  /**
   * No description
   * @tags collarCoordinateSurveyLog
   * @name CollarCoordinateSurveyLogControllerUpdate
   * @summary Update a collarCoordinateSurveyLog
   * @request PUT:/api/v1/collar-coordinate-survey-log/{id}
   * @secure
   */
  export namespace CollarCoordinateSurveyLogControllerUpdate {
    export type RequestParams = {
      /** CollarCoordinateSurveyLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCollarCoordinateSurveyLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = CollarCoordinateSurveyLog;
  }

  /**
   * No description
   * @tags collarCoordinateSurveyLog
   * @name CollarCoordinateSurveyLogControllerRemove
   * @summary Delete a collarCoordinateSurveyLog
   * @request DELETE:/api/v1/collar-coordinate-survey-log/{id}
   * @secure
   */
  export namespace CollarCoordinateSurveyLogControllerRemove {
    export type RequestParams = {
      /** CollarCoordinateSurveyLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags collarHistory
   * @name CollarHistoryControllerCreate
   * @summary Create a new collarHistory
   * @request POST:/api/v1/collar-history
   * @secure
   */
  export namespace CollarHistoryControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCollarHistoryDto;
    export type RequestHeaders = {};
    export type ResponseBody = CollarHistory;
  }

  /**
   * No description
   * @tags collarHistory
   * @name CollarHistoryControllerFindAll
   * @summary Get all collarHistorys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/collar-history
   * @secure
   */
  export namespace CollarHistoryControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CollarHistoryControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CollarHistory[];
    };
  }

  /**
   * No description
   * @tags collarHistory
   * @name CollarHistoryControllerFindOne
   * @summary Get a collarHistory by id
   * @request GET:/api/v1/collar-history/{id}
   * @secure
   */
  export namespace CollarHistoryControllerFindOne {
    export type RequestParams = {
      /** CollarHistoryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CollarHistory;
  }

  /**
   * No description
   * @tags collarHistory
   * @name CollarHistoryControllerUpdate
   * @summary Update a collarHistory
   * @request PUT:/api/v1/collar-history/{id}
   * @secure
   */
  export namespace CollarHistoryControllerUpdate {
    export type RequestParams = {
      /** CollarHistoryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCollarHistoryDto;
    export type RequestHeaders = {};
    export type ResponseBody = CollarHistory;
  }

  /**
   * No description
   * @tags collarHistory
   * @name CollarHistoryControllerRemove
   * @summary Delete a collarHistory
   * @request DELETE:/api/v1/collar-history/{id}
   * @secure
   */
  export namespace CollarHistoryControllerRemove {
    export type RequestParams = {
      /** CollarHistoryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags comment
   * @name CommentControllerCreate
   * @summary Create a new comment
   * @request POST:/api/v1/comment
   * @secure
   */
  export namespace CommentControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCommentDto;
    export type RequestHeaders = {};
    export type ResponseBody = Comment;
  }

  /**
   * No description
   * @tags comment
   * @name CommentControllerFindAll
   * @summary Get all comments with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/comment
   * @secure
   */
  export namespace CommentControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CommentControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Comment[];
    };
  }

  /**
   * No description
   * @tags comment
   * @name CommentControllerFindOne
   * @summary Get a comment by id
   * @request GET:/api/v1/comment/{id}
   * @secure
   */
  export namespace CommentControllerFindOne {
    export type RequestParams = {
      /** CommentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Comment;
  }

  /**
   * No description
   * @tags comment
   * @name CommentControllerUpdate
   * @summary Update a comment
   * @request PUT:/api/v1/comment/{id}
   * @secure
   */
  export namespace CommentControllerUpdate {
    export type RequestParams = {
      /** CommentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCommentDto;
    export type RequestHeaders = {};
    export type ResponseBody = Comment;
  }

  /**
   * No description
   * @tags comment
   * @name CommentControllerRemove
   * @summary Delete a comment
   * @request DELETE:/api/v1/comment/{id}
   * @secure
   */
  export namespace CommentControllerRemove {
    export type RequestParams = {
      /** CommentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags cycloneCleaning
   * @name CycloneCleaningControllerCreate
   * @summary Create a new cycloneCleaning
   * @request POST:/api/v1/cyclone-cleaning
   * @secure
   */
  export namespace CycloneCleaningControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCycloneCleaningDto;
    export type RequestHeaders = {};
    export type ResponseBody = CycloneCleaning;
  }

  /**
   * No description
   * @tags cycloneCleaning
   * @name CycloneCleaningControllerFindAll
   * @summary Get all cycloneCleanings with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/cyclone-cleaning
   * @secure
   */
  export namespace CycloneCleaningControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CycloneCleaningControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CycloneCleaning[];
    };
  }

  /**
   * No description
   * @tags cycloneCleaning
   * @name CycloneCleaningControllerFindOne
   * @summary Get a cycloneCleaning by id
   * @request GET:/api/v1/cyclone-cleaning/{id}
   * @secure
   */
  export namespace CycloneCleaningControllerFindOne {
    export type RequestParams = {
      /** CycloneCleaningId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CycloneCleaning;
  }

  /**
   * No description
   * @tags cycloneCleaning
   * @name CycloneCleaningControllerUpdate
   * @summary Update a cycloneCleaning
   * @request PUT:/api/v1/cyclone-cleaning/{id}
   * @secure
   */
  export namespace CycloneCleaningControllerUpdate {
    export type RequestParams = {
      /** CycloneCleaningId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCycloneCleaningDto;
    export type RequestHeaders = {};
    export type ResponseBody = CycloneCleaning;
  }

  /**
   * No description
   * @tags cycloneCleaning
   * @name CycloneCleaningControllerRemove
   * @summary Delete a cycloneCleaning
   * @request DELETE:/api/v1/cyclone-cleaning/{id}
   * @secure
   */
  export namespace CycloneCleaningControllerRemove {
    export type RequestParams = {
      /** CycloneCleaningId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags cycloneCleaningLog
   * @name CycloneCleaningLogControllerCreate
   * @summary Create a new cycloneCleaningLog
   * @request POST:/api/v1/cyclone-cleaning-log
   * @secure
   */
  export namespace CycloneCleaningLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCycloneCleaningLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = CycloneCleaningLog;
  }

  /**
   * No description
   * @tags cycloneCleaningLog
   * @name CycloneCleaningLogControllerFindAll
   * @summary Get all cycloneCleaningLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/cyclone-cleaning-log
   * @secure
   */
  export namespace CycloneCleaningLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CycloneCleaningLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CycloneCleaningLog[];
    };
  }

  /**
   * No description
   * @tags cycloneCleaningLog
   * @name CycloneCleaningLogControllerFindOne
   * @summary Get a cycloneCleaningLog by id
   * @request GET:/api/v1/cyclone-cleaning-log/{id}
   * @secure
   */
  export namespace CycloneCleaningLogControllerFindOne {
    export type RequestParams = {
      /** CycloneCleaningLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CycloneCleaningLog;
  }

  /**
   * No description
   * @tags cycloneCleaningLog
   * @name CycloneCleaningLogControllerUpdate
   * @summary Update a cycloneCleaningLog
   * @request PUT:/api/v1/cyclone-cleaning-log/{id}
   * @secure
   */
  export namespace CycloneCleaningLogControllerUpdate {
    export type RequestParams = {
      /** CycloneCleaningLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCycloneCleaningLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = CycloneCleaningLog;
  }

  /**
   * No description
   * @tags cycloneCleaningLog
   * @name CycloneCleaningLogControllerRemove
   * @summary Delete a cycloneCleaningLog
   * @request DELETE:/api/v1/cyclone-cleaning-log/{id}
   * @secure
   */
  export namespace CycloneCleaningLogControllerRemove {
    export type RequestParams = {
      /** CycloneCleaningLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillMethod
   * @name DrillMethodControllerCreate
   * @summary Create a new drillMethod
   * @request POST:/api/v1/drill-method
   * @secure
   */
  export namespace DrillMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillMethod;
  }

  /**
   * No description
   * @tags drillMethod
   * @name DrillMethodControllerFindAll
   * @summary Get all drillMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-method
   * @secure
   */
  export namespace DrillMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillMethod[];
    };
  }

  /**
   * No description
   * @tags drillMethod
   * @name DrillMethodControllerFindOne
   * @summary Get a drillMethod by id
   * @request GET:/api/v1/drill-method/{id}
   * @secure
   */
  export namespace DrillMethodControllerFindOne {
    export type RequestParams = {
      /** DrillMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillMethod;
  }

  /**
   * No description
   * @tags drillMethod
   * @name DrillMethodControllerUpdate
   * @summary Update a drillMethod
   * @request PUT:/api/v1/drill-method/{id}
   * @secure
   */
  export namespace DrillMethodControllerUpdate {
    export type RequestParams = {
      /** DrillMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillMethod;
  }

  /**
   * No description
   * @tags drillMethod
   * @name DrillMethodControllerRemove
   * @summary Delete a drillMethod
   * @request DELETE:/api/v1/drill-method/{id}
   * @secure
   */
  export namespace DrillMethodControllerRemove {
    export type RequestParams = {
      /** DrillMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillMethodLog
   * @name DrillMethodLogControllerCreate
   * @summary Create a new drillMethodLog
   * @request POST:/api/v1/drill-method-log
   * @secure
   */
  export namespace DrillMethodLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillMethodLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillMethodLog;
  }

  /**
   * No description
   * @tags drillMethodLog
   * @name DrillMethodLogControllerFindAll
   * @summary Get all drillMethodLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-method-log
   * @secure
   */
  export namespace DrillMethodLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillMethodLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillMethodLog[];
    };
  }

  /**
   * No description
   * @tags drillMethodLog
   * @name DrillMethodLogControllerFindOne
   * @summary Get a drillMethodLog by id
   * @request GET:/api/v1/drill-method-log/{id}
   * @secure
   */
  export namespace DrillMethodLogControllerFindOne {
    export type RequestParams = {
      /** DrillMethodLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillMethodLog;
  }

  /**
   * No description
   * @tags drillMethodLog
   * @name DrillMethodLogControllerUpdate
   * @summary Update a drillMethodLog
   * @request PUT:/api/v1/drill-method-log/{id}
   * @secure
   */
  export namespace DrillMethodLogControllerUpdate {
    export type RequestParams = {
      /** DrillMethodLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillMethodLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillMethodLog;
  }

  /**
   * No description
   * @tags drillMethodLog
   * @name DrillMethodLogControllerRemove
   * @summary Delete a drillMethodLog
   * @request DELETE:/api/v1/drill-method-log/{id}
   * @secure
   */
  export namespace DrillMethodLogControllerRemove {
    export type RequestParams = {
      /** DrillMethodLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags hole
   * @name HoleControllerCreate
   * @summary Create a new hole
   * @request POST:/api/v1/hole
   * @secure
   */
  export namespace HoleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHoleDto;
    export type RequestHeaders = {};
    export type ResponseBody = Hole;
  }

  /**
   * No description
   * @tags hole
   * @name HoleControllerFindAll
   * @summary Get all holes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole
   * @secure
   */
  export namespace HoleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HoleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Hole[];
    };
  }

  /**
   * No description
   * @tags hole
   * @name HoleControllerFindOne
   * @summary Get a hole by id
   * @request GET:/api/v1/hole/{id}
   * @secure
   */
  export namespace HoleControllerFindOne {
    export type RequestParams = {
      /** HoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Hole;
  }

  /**
   * No description
   * @tags hole
   * @name HoleControllerUpdate
   * @summary Update a hole
   * @request PUT:/api/v1/hole/{id}
   * @secure
   */
  export namespace HoleControllerUpdate {
    export type RequestParams = {
      /** HoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHoleDto;
    export type RequestHeaders = {};
    export type ResponseBody = Hole;
  }

  /**
   * No description
   * @tags hole
   * @name HoleControllerRemove
   * @summary Delete a hole
   * @request DELETE:/api/v1/hole/{id}
   * @secure
   */
  export namespace HoleControllerRemove {
    export type RequestParams = {
      /** HoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags holeName
   * @name HoleNameControllerCreate
   * @summary Create a new holeName
   * @request POST:/api/v1/hole-name
   * @secure
   */
  export namespace HoleNameControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHoleNameDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleName;
  }

  /**
   * No description
   * @tags holeName
   * @name HoleNameControllerFindAll
   * @summary Get all holeNames with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole-name
   * @secure
   */
  export namespace HoleNameControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HoleNameControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: HoleName[];
    };
  }

  /**
   * No description
   * @tags holeName
   * @name HoleNameControllerFindOne
   * @summary Get a holeName by id
   * @request GET:/api/v1/hole-name/{id}
   * @secure
   */
  export namespace HoleNameControllerFindOne {
    export type RequestParams = {
      /** HoleNameId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = HoleName;
  }

  /**
   * No description
   * @tags holeName
   * @name HoleNameControllerUpdate
   * @summary Update a holeName
   * @request PUT:/api/v1/hole-name/{id}
   * @secure
   */
  export namespace HoleNameControllerUpdate {
    export type RequestParams = {
      /** HoleNameId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHoleNameDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleName;
  }

  /**
   * No description
   * @tags holeName
   * @name HoleNameControllerRemove
   * @summary Delete a holeName
   * @request DELETE:/api/v1/hole-name/{id}
   * @secure
   */
  export namespace HoleNameControllerRemove {
    export type RequestParams = {
      /** HoleNameId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags metaData
   * @name MetaDataControllerCreate
   * @summary Create a new metaData
   * @request POST:/api/v1/meta-data
   * @secure
   */
  export namespace MetaDataControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMetaDataDto;
    export type RequestHeaders = {};
    export type ResponseBody = MetaData;
  }

  /**
   * No description
   * @tags metaData
   * @name MetaDataControllerFindAll
   * @summary Get all metaDatas with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/meta-data
   * @secure
   */
  export namespace MetaDataControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MetaDataControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MetaData[];
    };
  }

  /**
   * No description
   * @tags metaData
   * @name MetaDataControllerFindOne
   * @summary Get a metaData by id
   * @request GET:/api/v1/meta-data/{id}
   * @secure
   */
  export namespace MetaDataControllerFindOne {
    export type RequestParams = {
      /** MetaDataId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MetaData;
  }

  /**
   * No description
   * @tags metaData
   * @name MetaDataControllerUpdate
   * @summary Update a metaData
   * @request PUT:/api/v1/meta-data/{id}
   * @secure
   */
  export namespace MetaDataControllerUpdate {
    export type RequestParams = {
      /** MetaDataId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMetaDataDto;
    export type RequestHeaders = {};
    export type ResponseBody = MetaData;
  }

  /**
   * No description
   * @tags metaData
   * @name MetaDataControllerRemove
   * @summary Delete a metaData
   * @request DELETE:/api/v1/meta-data/{id}
   * @secure
   */
  export namespace MetaDataControllerRemove {
    export type RequestParams = {
      /** MetaDataId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags metaDataLog
   * @name MetaDataLogControllerCreate
   * @summary Create a new metaDataLog
   * @request POST:/api/v1/meta-data-log
   * @secure
   */
  export namespace MetaDataLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMetaDataLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = MetaDataLog;
  }

  /**
   * No description
   * @tags metaDataLog
   * @name MetaDataLogControllerFindAll
   * @summary Get all metaDataLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/meta-data-log
   * @secure
   */
  export namespace MetaDataLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MetaDataLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MetaDataLog[];
    };
  }

  /**
   * No description
   * @tags metaDataLog
   * @name MetaDataLogControllerFindOne
   * @summary Get a metaDataLog by id
   * @request GET:/api/v1/meta-data-log/{id}
   * @secure
   */
  export namespace MetaDataLogControllerFindOne {
    export type RequestParams = {
      /** MetaDataLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MetaDataLog;
  }

  /**
   * No description
   * @tags metaDataLog
   * @name MetaDataLogControllerUpdate
   * @summary Update a metaDataLog
   * @request PUT:/api/v1/meta-data-log/{id}
   * @secure
   */
  export namespace MetaDataLogControllerUpdate {
    export type RequestParams = {
      /** MetaDataLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMetaDataLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = MetaDataLog;
  }

  /**
   * No description
   * @tags metaDataLog
   * @name MetaDataLogControllerRemove
   * @summary Delete a metaDataLog
   * @request DELETE:/api/v1/meta-data-log/{id}
   * @secure
   */
  export namespace MetaDataLogControllerRemove {
    export type RequestParams = {
      /** MetaDataLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rigSetup
   * @name RigSetupControllerCreate
   * @summary Create a new rigSetup
   * @request POST:/api/v1/rig-setup
   * @secure
   */
  export namespace RigSetupControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRigSetupDto;
    export type RequestHeaders = {};
    export type ResponseBody = RigSetup;
  }

  /**
   * No description
   * @tags rigSetup
   * @name RigSetupControllerFindAll
   * @summary Get all rigSetups with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/rig-setup
   * @secure
   */
  export namespace RigSetupControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RigSetupControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RigSetup[];
    };
  }

  /**
   * No description
   * @tags rigSetup
   * @name RigSetupControllerFindOne
   * @summary Get a rigSetup by id
   * @request GET:/api/v1/rig-setup/{id}
   * @secure
   */
  export namespace RigSetupControllerFindOne {
    export type RequestParams = {
      /** RigSetupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RigSetup;
  }

  /**
   * No description
   * @tags rigSetup
   * @name RigSetupControllerUpdate
   * @summary Update a rigSetup
   * @request PUT:/api/v1/rig-setup/{id}
   * @secure
   */
  export namespace RigSetupControllerUpdate {
    export type RequestParams = {
      /** RigSetupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRigSetupDto;
    export type RequestHeaders = {};
    export type ResponseBody = RigSetup;
  }

  /**
   * No description
   * @tags rigSetup
   * @name RigSetupControllerRemove
   * @summary Delete a rigSetup
   * @request DELETE:/api/v1/rig-setup/{id}
   * @secure
   */
  export namespace RigSetupControllerRemove {
    export type RequestParams = {
      /** RigSetupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sectionVersion
   * @name SectionVersionControllerCreate
   * @summary Create a new sectionVersion
   * @request POST:/api/v1/section-version
   * @secure
   */
  export namespace SectionVersionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSectionVersionDto;
    export type RequestHeaders = {};
    export type ResponseBody = SectionVersion;
  }

  /**
   * No description
   * @tags sectionVersion
   * @name SectionVersionControllerFindAll
   * @summary Get all sectionVersions with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/section-version
   * @secure
   */
  export namespace SectionVersionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SectionVersionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SectionVersion[];
    };
  }

  /**
   * No description
   * @tags sectionVersion
   * @name SectionVersionControllerFindOne
   * @summary Get a sectionVersion by id
   * @request GET:/api/v1/section-version/{id}
   * @secure
   */
  export namespace SectionVersionControllerFindOne {
    export type RequestParams = {
      /** SectionVersionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SectionVersion;
  }

  /**
   * No description
   * @tags sectionVersion
   * @name SectionVersionControllerUpdate
   * @summary Update a sectionVersion
   * @request PUT:/api/v1/section-version/{id}
   * @secure
   */
  export namespace SectionVersionControllerUpdate {
    export type RequestParams = {
      /** SectionVersionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSectionVersionDto;
    export type RequestHeaders = {};
    export type ResponseBody = SectionVersion;
  }

  /**
   * No description
   * @tags sectionVersion
   * @name SectionVersionControllerRemove
   * @summary Delete a sectionVersion
   * @request DELETE:/api/v1/section-version/{id}
   * @secure
   */
  export namespace SectionVersionControllerRemove {
    export type RequestParams = {
      /** SectionVersionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags survey
   * @name SurveyControllerCreate
   * @summary Create a new survey (with automatic LoggingEvent handling)
   * @request POST:/api/v1/survey
   * @secure
   */
  export namespace SurveyControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSurveyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Survey;
  }

  /**
   * No description
   * @tags survey
   * @name SurveyControllerFindAll
   * @summary Get all surveys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/survey
   * @secure
   */
  export namespace SurveyControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SurveyControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Survey[];
    };
  }

  /**
   * No description
   * @tags survey
   * @name SurveyControllerFindOne
   * @summary Get a survey by id
   * @request GET:/api/v1/survey/{id}
   * @secure
   */
  export namespace SurveyControllerFindOne {
    export type RequestParams = {
      /** SurveyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Survey;
  }

  /**
   * No description
   * @tags survey
   * @name SurveyControllerUpdate
   * @summary Update a survey (with automatic LoggingEvent handling)
   * @request PUT:/api/v1/survey/{id}
   * @secure
   */
  export namespace SurveyControllerUpdate {
    export type RequestParams = {
      /** SurveyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSurveyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Survey;
  }

  /**
   * No description
   * @tags survey
   * @name SurveyControllerRemove
   * @summary Delete a survey
   * @request DELETE:/api/v1/survey/{id}
   * @secure
   */
  export namespace SurveyControllerRemove {
    export type RequestParams = {
      /** SurveyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags survey
   * @name SurveyControllerFindByCollarId
   * @summary Get all CollarSurveys by CollarId with optional filtering and sorting
   * @request GET:/api/v1/survey/by-collar/{collarId}
   * @secure
   */
  export namespace SurveyControllerFindByCollarId {
    export type RequestParams = {
      /** CollarId (UUID) */
      collarId: string;
    };
    export type RequestQuery = {
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Survey[];
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerCreate
   * @summary Create a new surveyLog
   * @request POST:/api/v1/survey-log
   * @secure
   */
  export namespace SurveyLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSurveyLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyLog;
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerFindAll
   * @summary Get all surveyLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/survey-log
   * @secure
   */
  export namespace SurveyLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SurveyLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SurveyLog[];
    };
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerFindAllByCollarId
   * @summary Get all surveyLogs by CollarId (through Survey.CollarId relationship) with optional filtering and sorting
   * @request GET:/api/v1/survey-log/by-collar/{collarId}
   * @secure
   */
  export namespace SurveyLogControllerFindAllByCollarId {
    export type RequestParams = {
      /** CollarId (UUID) */
      collarId: string;
    };
    export type RequestQuery = {
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyLog[];
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerFindOne
   * @summary Get a surveyLog by id
   * @request GET:/api/v1/survey-log/{id}
   * @secure
   */
  export namespace SurveyLogControllerFindOne {
    export type RequestParams = {
      /** SurveyLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyLog;
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerUpdate
   * @summary Update a surveyLog
   * @request PUT:/api/v1/survey-log/{id}
   * @secure
   */
  export namespace SurveyLogControllerUpdate {
    export type RequestParams = {
      /** SurveyLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSurveyLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyLog;
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerRemove
   * @summary Delete a surveyLog
   * @request DELETE:/api/v1/survey-log/{id}
   * @secure
   */
  export namespace SurveyLogControllerRemove {
    export type RequestParams = {
      /** SurveyLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerBulkUpsert
   * @summary Bulk upsert survey logs with chunking and transaction management
   * @request POST:/api/v1/survey-log/bulk-upsert
   * @secure
   */
  export namespace SurveyLogControllerBulkUpsert {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpsertSurveyLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyLog[];
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerFindAllAuditLogs
   * @summary Get all survey log audit logs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/survey-log/audit-logs
   * @secure
   */
  export namespace SurveyLogControllerFindAllAuditLogs {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SurveyLogControllerFindAllAuditLogsParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SurveyLog[];
    };
  }

  /**
   * No description
   * @tags surveyLog
   * @name SurveyLogControllerFindOneAuditLog
   * @summary Get a survey log audit log by id
   * @request GET:/api/v1/survey-log/audit-logs/{id}
   * @secure
   */
  export namespace SurveyLogControllerFindOneAuditLog {
    export type RequestParams = {
      /** SurveyLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyLog;
  }

  /**
   * No description
   * @tags validationError
   * @name ValidationErrorControllerCreate
   * @summary Create a new validationError
   * @request POST:/api/v1/validation-error
   * @secure
   */
  export namespace ValidationErrorControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateValidationErrorDto;
    export type RequestHeaders = {};
    export type ResponseBody = ValidationError;
  }

  /**
   * No description
   * @tags validationError
   * @name ValidationErrorControllerFindAll
   * @summary Get all validationErrors with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/validation-error
   * @secure
   */
  export namespace ValidationErrorControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ValidationErrorControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ValidationError[];
    };
  }

  /**
   * No description
   * @tags validationError
   * @name ValidationErrorControllerFindOne
   * @summary Get a validationError by id
   * @request GET:/api/v1/validation-error/{id}
   * @secure
   */
  export namespace ValidationErrorControllerFindOne {
    export type RequestParams = {
      /** ValidationErrorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ValidationError;
  }

  /**
   * No description
   * @tags validationError
   * @name ValidationErrorControllerUpdate
   * @summary Update a validationError
   * @request PUT:/api/v1/validation-error/{id}
   * @secure
   */
  export namespace ValidationErrorControllerUpdate {
    export type RequestParams = {
      /** ValidationErrorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateValidationErrorDto;
    export type RequestHeaders = {};
    export type ResponseBody = ValidationError;
  }

  /**
   * No description
   * @tags validationError
   * @name ValidationErrorControllerRemove
   * @summary Delete a validationError
   * @request DELETE:/api/v1/validation-error/{id}
   * @secure
   */
  export namespace ValidationErrorControllerRemove {
    export type RequestParams = {
      /** ValidationErrorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillPattern
   * @name DrillPatternControllerCreate
   * @summary Create a new drillPattern
   * @request POST:/api/v1/drill-pattern
   * @secure
   */
  export namespace DrillPatternControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillPatternDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPattern;
  }

  /**
   * No description
   * @tags drillPattern
   * @name DrillPatternControllerFindAll
   * @summary Get all drillPatterns with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-pattern
   * @secure
   */
  export namespace DrillPatternControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillPatternControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillPattern[];
    };
  }

  /**
   * No description
   * @tags drillPattern
   * @name DrillPatternControllerFindOne
   * @summary Get a drillPattern by id
   * @request GET:/api/v1/drill-pattern/{id}
   * @secure
   */
  export namespace DrillPatternControllerFindOne {
    export type RequestParams = {
      /** DrillPatternId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPattern;
  }

  /**
   * No description
   * @tags drillPattern
   * @name DrillPatternControllerUpdate
   * @summary Update a drillPattern
   * @request PUT:/api/v1/drill-pattern/{id}
   * @secure
   */
  export namespace DrillPatternControllerUpdate {
    export type RequestParams = {
      /** DrillPatternId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillPatternDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPattern;
  }

  /**
   * No description
   * @tags drillPattern
   * @name DrillPatternControllerRemove
   * @summary Delete a drillPattern
   * @request DELETE:/api/v1/drill-pattern/{id}
   * @secure
   */
  export namespace DrillPatternControllerRemove {
    export type RequestParams = {
      /** DrillPatternId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillPlan
   * @name DrillPlanControllerCreate
   * @summary Create a new drillPlan
   * @request POST:/api/v1/drill-plan
   * @secure
   */
  export namespace DrillPlanControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillPlanDto;
    export type RequestHeaders = {};
    export type ResponseBody = UiDrillPlanBase;
  }

  /**
   * No description
   * @tags drillPlan
   * @name DrillPlanControllerFindAll
   * @summary Get all drillPlans with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-plan
   * @secure
   */
  export namespace DrillPlanControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillPlanControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillPlan[];
    };
  }

  /**
   * No description
   * @tags drillPlan
   * @name DrillPlanControllerUpsert
   * @summary Create a new drillPlan
   * @request POST:/api/v1/drill-plan/upsert
   * @secure
   */
  export namespace DrillPlanControllerUpsert {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UiDrillPlan;
    export type RequestHeaders = {};
    export type ResponseBody = UiDrillPlanBase;
  }

  /**
   * No description
   * @tags drillPlan
   * @name DrillPlanControllerFindOne
   * @summary Get a drillPlan by id
   * @request GET:/api/v1/drill-plan/{id}
   * @secure
   */
  export namespace DrillPlanControllerFindOne {
    export type RequestParams = {
      /** DrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UiDrillPlanBase;
  }

  /**
   * No description
   * @tags drillPlan
   * @name DrillPlanControllerUpdate
   * @summary Update a drillPlan
   * @request PUT:/api/v1/drill-plan/{id}
   * @secure
   */
  export namespace DrillPlanControllerUpdate {
    export type RequestParams = {
      /** DrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UiDrillPlan;
    export type RequestHeaders = {};
    export type ResponseBody = UiDrillPlanBase;
  }

  /**
   * @description Validates state machine rules, permissions, and readiness checks before transitioning
   * @tags drillPlan
   * @name DrillPlanControllerTransitionStatus
   * @summary Transition drill plan to a new status
   * @request POST:/api/v1/drill-plan/{id}/transition
   * @secure
   */
  export namespace DrillPlanControllerTransitionStatus {
    export type RequestParams = {
      /** DrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = TransitionStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = UiDrillPlan;
  }

  /**
   * @description Returns list of statuses the plan can transition to based on current status and user role
   * @tags drillPlan
   * @name DrillPlanControllerGetAvailableTransitions
   * @summary Get available status transitions for a drill plan
   * @request GET:/api/v1/drill-plan/{id}/available-transitions
   * @secure
   */
  export namespace DrillPlanControllerGetAvailableTransitions {
    export type RequestParams = {
      /** DrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AvailableTransitionsDto;
  }

  /**
   * @description Validates if the drill plan meets all requirements for the target status
   * @tags drillPlan
   * @name DrillPlanControllerCheckReadiness
   * @summary Check readiness for a specific status transition
   * @request GET:/api/v1/drill-plan/{id}/readiness/{toStatus}
   * @secure
   */
  export namespace DrillPlanControllerCheckReadiness {
    export type RequestParams = {
      /** DrillPlanId (UUID) */
      id: string;
      /** Target status to check readiness for */
      toStatus: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ReadinessCheckResultDto;
  }

  /**
   * @description Returns chronological list of all status changes with metadata
   * @tags drillPlan
   * @name DrillPlanControllerGetStatusHistory
   * @summary Get status transition history for a drill plan
   * @request GET:/api/v1/drill-plan/{id}/status-history
   * @secure
   */
  export namespace DrillPlanControllerGetStatusHistory {
    export type RequestParams = {
      /** DrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPlanStatusHistoryBase[];
  }

  /**
   * No description
   * @tags drillPlanStatusHistory
   * @name DrillPlanStatusHistoryControllerCreate
   * @summary Create a new drillPlanStatusHistory
   * @request POST:/api/v1/drill-plan-status-history
   * @secure
   */
  export namespace DrillPlanStatusHistoryControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillPlanStatusHistoryDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPlanStatusHistory;
  }

  /**
   * No description
   * @tags drillPlanStatusHistory
   * @name DrillPlanStatusHistoryControllerFindAll
   * @summary Get all drillPlanStatusHistorys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-plan-status-history
   * @secure
   */
  export namespace DrillPlanStatusHistoryControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillPlanStatusHistoryControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillPlanStatusHistory[];
    };
  }

  /**
   * No description
   * @tags drillPlanStatusHistory
   * @name DrillPlanStatusHistoryControllerFindOne
   * @summary Get a drillPlanStatusHistory by id
   * @request GET:/api/v1/drill-plan-status-history/{id}
   * @secure
   */
  export namespace DrillPlanStatusHistoryControllerFindOne {
    export type RequestParams = {
      /** DrillPlanStatusHistoryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPlanStatusHistory;
  }

  /**
   * No description
   * @tags drillPlanStatusHistory
   * @name DrillPlanStatusHistoryControllerUpdate
   * @summary Update a drillPlanStatusHistory
   * @request PUT:/api/v1/drill-plan-status-history/{id}
   * @secure
   */
  export namespace DrillPlanStatusHistoryControllerUpdate {
    export type RequestParams = {
      /** DrillPlanStatusHistoryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillPlanStatusHistoryDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPlanStatusHistory;
  }

  /**
   * No description
   * @tags drillPlanStatusHistory
   * @name DrillPlanStatusHistoryControllerRemove
   * @summary Delete a drillPlanStatusHistory
   * @request DELETE:/api/v1/drill-plan-status-history/{id}
   * @secure
   */
  export namespace DrillPlanStatusHistoryControllerRemove {
    export type RequestParams = {
      /** DrillPlanStatusHistoryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillProgram
   * @name DrillProgramControllerCreate
   * @summary Create a new drillProgram
   * @request POST:/api/v1/drill-program
   * @secure
   */
  export namespace DrillProgramControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillProgramDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillProgram;
  }

  /**
   * No description
   * @tags drillProgram
   * @name DrillProgramControllerFindAll
   * @summary Get all drillPrograms with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-program
   * @secure
   */
  export namespace DrillProgramControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillProgramControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillProgram[];
    };
  }

  /**
   * No description
   * @tags drillProgram
   * @name DrillProgramControllerFindOne
   * @summary Get a drillProgram by id
   * @request GET:/api/v1/drill-program/{id}
   * @secure
   */
  export namespace DrillProgramControllerFindOne {
    export type RequestParams = {
      /** DrillProgramId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillProgram;
  }

  /**
   * No description
   * @tags drillProgram
   * @name DrillProgramControllerUpdate
   * @summary Update a drillProgram
   * @request PUT:/api/v1/drill-program/{id}
   * @secure
   */
  export namespace DrillProgramControllerUpdate {
    export type RequestParams = {
      /** DrillProgramId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillProgramDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillProgram;
  }

  /**
   * No description
   * @tags drillProgram
   * @name DrillProgramControllerRemove
   * @summary Delete a drillProgram
   * @request DELETE:/api/v1/drill-program/{id}
   * @secure
   */
  export namespace DrillProgramControllerRemove {
    export type RequestParams = {
      /** DrillProgramId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geologyCombined
   * @name GeologyCombinedControllerCreate
   * @summary Create a new geologyCombined
   * @request POST:/api/v1/geology-combined
   * @secure
   */
  export namespace GeologyCombinedControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeologyCombinedDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeologyCombined;
  }

  /**
   * No description
   * @tags geologyCombined
   * @name GeologyCombinedControllerFindAll
   * @summary Get all geologyCombineds with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geology-combined
   * @secure
   */
  export namespace GeologyCombinedControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeologyCombinedControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeologyCombined[];
    };
  }

  /**
   * No description
   * @tags geologyCombined
   * @name GeologyCombinedControllerFindOne
   * @summary Get a geologyCombined by id
   * @request GET:/api/v1/geology-combined/{id}
   * @secure
   */
  export namespace GeologyCombinedControllerFindOne {
    export type RequestParams = {
      /** GeologyCombinedId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeologyCombined;
  }

  /**
   * No description
   * @tags geologyCombined
   * @name GeologyCombinedControllerUpdate
   * @summary Update a geologyCombined
   * @request PUT:/api/v1/geology-combined/{id}
   * @secure
   */
  export namespace GeologyCombinedControllerUpdate {
    export type RequestParams = {
      /** GeologyCombinedId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeologyCombinedDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeologyCombined;
  }

  /**
   * No description
   * @tags geologyCombined
   * @name GeologyCombinedControllerRemove
   * @summary Delete a geologyCombined
   * @request DELETE:/api/v1/geology-combined/{id}
   * @secure
   */
  export namespace GeologyCombinedControllerRemove {
    export type RequestParams = {
      /** GeologyCombinedId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geologyCombinedLog
   * @name GeologyCombinedLogControllerCreate
   * @summary Create a new geologyCombinedLog
   * @request POST:/api/v1/geology-combined-log
   * @secure
   */
  export namespace GeologyCombinedLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeologyCombinedLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeologyCombinedLog;
  }

  /**
   * No description
   * @tags geologyCombinedLog
   * @name GeologyCombinedLogControllerFindAll
   * @summary Get all geologyCombinedLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geology-combined-log
   * @secure
   */
  export namespace GeologyCombinedLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeologyCombinedLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeologyCombinedLog[];
    };
  }

  /**
   * No description
   * @tags geologyCombinedLog
   * @name GeologyCombinedLogControllerFindOne
   * @summary Get a geologyCombinedLog by id
   * @request GET:/api/v1/geology-combined-log/{id}
   * @secure
   */
  export namespace GeologyCombinedLogControllerFindOne {
    export type RequestParams = {
      /** GeologyCombinedLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeologyCombinedLog;
  }

  /**
   * No description
   * @tags geologyCombinedLog
   * @name GeologyCombinedLogControllerUpdate
   * @summary Update a geologyCombinedLog
   * @request PUT:/api/v1/geology-combined-log/{id}
   * @secure
   */
  export namespace GeologyCombinedLogControllerUpdate {
    export type RequestParams = {
      /** GeologyCombinedLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeologyCombinedLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeologyCombinedLog;
  }

  /**
   * No description
   * @tags geologyCombinedLog
   * @name GeologyCombinedLogControllerRemove
   * @summary Delete a geologyCombinedLog
   * @request DELETE:/api/v1/geology-combined-log/{id}
   * @secure
   */
  export namespace GeologyCombinedLogControllerRemove {
    export type RequestParams = {
      /** GeologyCombinedLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags shear
   * @name ShearControllerCreate
   * @summary Create a new shear
   * @request POST:/api/v1/shear
   * @secure
   */
  export namespace ShearControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateShearDto;
    export type RequestHeaders = {};
    export type ResponseBody = Shear;
  }

  /**
   * No description
   * @tags shear
   * @name ShearControllerFindAll
   * @summary Get all shears with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/shear
   * @secure
   */
  export namespace ShearControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ShearControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Shear[];
    };
  }

  /**
   * No description
   * @tags shear
   * @name ShearControllerFindOne
   * @summary Get a shear by id
   * @request GET:/api/v1/shear/{id}
   * @secure
   */
  export namespace ShearControllerFindOne {
    export type RequestParams = {
      /** ShearId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Shear;
  }

  /**
   * No description
   * @tags shear
   * @name ShearControllerUpdate
   * @summary Update a shear
   * @request PUT:/api/v1/shear/{id}
   * @secure
   */
  export namespace ShearControllerUpdate {
    export type RequestParams = {
      /** ShearId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateShearDto;
    export type RequestHeaders = {};
    export type ResponseBody = Shear;
  }

  /**
   * No description
   * @tags shear
   * @name ShearControllerRemove
   * @summary Delete a shear
   * @request DELETE:/api/v1/shear/{id}
   * @secure
   */
  export namespace ShearControllerRemove {
    export type RequestParams = {
      /** ShearId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags shearLog
   * @name ShearLogControllerCreate
   * @summary Create a new shearLog
   * @request POST:/api/v1/shear-log
   * @secure
   */
  export namespace ShearLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateShearLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = ShearLog;
  }

  /**
   * No description
   * @tags shearLog
   * @name ShearLogControllerFindAll
   * @summary Get all shearLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/shear-log
   * @secure
   */
  export namespace ShearLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ShearLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ShearLog[];
    };
  }

  /**
   * No description
   * @tags shearLog
   * @name ShearLogControllerFindOne
   * @summary Get a shearLog by id
   * @request GET:/api/v1/shear-log/{id}
   * @secure
   */
  export namespace ShearLogControllerFindOne {
    export type RequestParams = {
      /** ShearLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ShearLog;
  }

  /**
   * No description
   * @tags shearLog
   * @name ShearLogControllerUpdate
   * @summary Update a shearLog
   * @request PUT:/api/v1/shear-log/{id}
   * @secure
   */
  export namespace ShearLogControllerUpdate {
    export type RequestParams = {
      /** ShearLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateShearLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = ShearLog;
  }

  /**
   * No description
   * @tags shearLog
   * @name ShearLogControllerRemove
   * @summary Delete a shearLog
   * @request DELETE:/api/v1/shear-log/{id}
   * @secure
   */
  export namespace ShearLogControllerRemove {
    export type RequestParams = {
      /** ShearLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structure
   * @name StructureControllerCreate
   * @summary Create a new structure
   * @request POST:/api/v1/structure
   * @secure
   */
  export namespace StructureControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructureDto;
    export type RequestHeaders = {};
    export type ResponseBody = Structure;
  }

  /**
   * No description
   * @tags structure
   * @name StructureControllerFindAll
   * @summary Get all structures with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/structure
   * @secure
   */
  export namespace StructureControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructureControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Structure[];
    };
  }

  /**
   * No description
   * @tags structure
   * @name StructureControllerFindOne
   * @summary Get a structure by id
   * @request GET:/api/v1/structure/{id}
   * @secure
   */
  export namespace StructureControllerFindOne {
    export type RequestParams = {
      /** StructureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Structure;
  }

  /**
   * No description
   * @tags structure
   * @name StructureControllerUpdate
   * @summary Update a structure
   * @request PUT:/api/v1/structure/{id}
   * @secure
   */
  export namespace StructureControllerUpdate {
    export type RequestParams = {
      /** StructureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructureDto;
    export type RequestHeaders = {};
    export type ResponseBody = Structure;
  }

  /**
   * No description
   * @tags structure
   * @name StructureControllerRemove
   * @summary Delete a structure
   * @request DELETE:/api/v1/structure/{id}
   * @secure
   */
  export namespace StructureControllerRemove {
    export type RequestParams = {
      /** StructureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structureLog
   * @name StructureLogControllerCreate
   * @summary Create a new structureLog
   * @request POST:/api/v1/structure-log
   * @secure
   */
  export namespace StructureLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructureLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructureLog;
  }

  /**
   * No description
   * @tags structureLog
   * @name StructureLogControllerFindAll
   * @summary Get all structureLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/structure-log
   * @secure
   */
  export namespace StructureLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructureLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructureLog[];
    };
  }

  /**
   * No description
   * @tags structureLog
   * @name StructureLogControllerFindOne
   * @summary Get a structureLog by id
   * @request GET:/api/v1/structure-log/{id}
   * @secure
   */
  export namespace StructureLogControllerFindOne {
    export type RequestParams = {
      /** StructureLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructureLog;
  }

  /**
   * No description
   * @tags structureLog
   * @name StructureLogControllerUpdate
   * @summary Update a structureLog
   * @request PUT:/api/v1/structure-log/{id}
   * @secure
   */
  export namespace StructureLogControllerUpdate {
    export type RequestParams = {
      /** StructureLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructureLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructureLog;
  }

  /**
   * No description
   * @tags structureLog
   * @name StructureLogControllerRemove
   * @summary Delete a structureLog
   * @request DELETE:/api/v1/structure-log/{id}
   * @secure
   */
  export namespace StructureLogControllerRemove {
    export type RequestParams = {
      /** StructureLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structurePtLog
   * @name StructurePtLogControllerCreate
   * @summary Create a new structurePtLog
   * @request POST:/api/v1/structure-pt-log
   * @secure
   */
  export namespace StructurePtLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructurePtLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructurePtLog;
  }

  /**
   * No description
   * @tags structurePtLog
   * @name StructurePtLogControllerFindAll
   * @summary Get all structurePtLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/structure-pt-log
   * @secure
   */
  export namespace StructurePtLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructurePtLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructurePtLog[];
    };
  }

  /**
   * No description
   * @tags structurePtLog
   * @name StructurePtLogControllerFindOne
   * @summary Get a structurePtLog by id
   * @request GET:/api/v1/structure-pt-log/{id}
   * @secure
   */
  export namespace StructurePtLogControllerFindOne {
    export type RequestParams = {
      /** StructurePtLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructurePtLog;
  }

  /**
   * No description
   * @tags structurePtLog
   * @name StructurePtLogControllerUpdate
   * @summary Update a structurePtLog
   * @request PUT:/api/v1/structure-pt-log/{id}
   * @secure
   */
  export namespace StructurePtLogControllerUpdate {
    export type RequestParams = {
      /** StructurePtLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructurePtLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructurePtLog;
  }

  /**
   * No description
   * @tags structurePtLog
   * @name StructurePtLogControllerRemove
   * @summary Delete a structurePtLog
   * @request DELETE:/api/v1/structure-pt-log/{id}
   * @secure
   */
  export namespace StructurePtLogControllerRemove {
    export type RequestParams = {
      /** StructurePtLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coreRecoveryRun
   * @name CoreRecoveryRunControllerCreate
   * @summary Create a new coreRecoveryRun
   * @request POST:/api/v1/core-recovery-run
   * @secure
   */
  export namespace CoreRecoveryRunControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCoreRecoveryRunDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreRecoveryRun;
  }

  /**
   * No description
   * @tags coreRecoveryRun
   * @name CoreRecoveryRunControllerFindAll
   * @summary Get all coreRecoveryRuns with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/core-recovery-run
   * @secure
   */
  export namespace CoreRecoveryRunControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CoreRecoveryRunControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CoreRecoveryRun[];
    };
  }

  /**
   * No description
   * @tags coreRecoveryRun
   * @name CoreRecoveryRunControllerFindOne
   * @summary Get a coreRecoveryRun by id
   * @request GET:/api/v1/core-recovery-run/{id}
   * @secure
   */
  export namespace CoreRecoveryRunControllerFindOne {
    export type RequestParams = {
      /** CoreRecoveryRunId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CoreRecoveryRun;
  }

  /**
   * No description
   * @tags coreRecoveryRun
   * @name CoreRecoveryRunControllerUpdate
   * @summary Update a coreRecoveryRun
   * @request PUT:/api/v1/core-recovery-run/{id}
   * @secure
   */
  export namespace CoreRecoveryRunControllerUpdate {
    export type RequestParams = {
      /** CoreRecoveryRunId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCoreRecoveryRunDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreRecoveryRun;
  }

  /**
   * No description
   * @tags coreRecoveryRun
   * @name CoreRecoveryRunControllerRemove
   * @summary Delete a coreRecoveryRun
   * @request DELETE:/api/v1/core-recovery-run/{id}
   * @secure
   */
  export namespace CoreRecoveryRunControllerRemove {
    export type RequestParams = {
      /** CoreRecoveryRunId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coreRecoveryRunLog
   * @name CoreRecoveryRunLogControllerCreate
   * @summary Create a new coreRecoveryRunLog
   * @request POST:/api/v1/core-recovery-run-log
   * @secure
   */
  export namespace CoreRecoveryRunLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCoreRecoveryRunLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreRecoveryRunLog;
  }

  /**
   * No description
   * @tags coreRecoveryRunLog
   * @name CoreRecoveryRunLogControllerFindAll
   * @summary Get all coreRecoveryRunLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/core-recovery-run-log
   * @secure
   */
  export namespace CoreRecoveryRunLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CoreRecoveryRunLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CoreRecoveryRunLog[];
    };
  }

  /**
   * No description
   * @tags coreRecoveryRunLog
   * @name CoreRecoveryRunLogControllerFindOne
   * @summary Get a coreRecoveryRunLog by id
   * @request GET:/api/v1/core-recovery-run-log/{id}
   * @secure
   */
  export namespace CoreRecoveryRunLogControllerFindOne {
    export type RequestParams = {
      /** CoreRecoveryRunLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CoreRecoveryRunLog;
  }

  /**
   * No description
   * @tags coreRecoveryRunLog
   * @name CoreRecoveryRunLogControllerUpdate
   * @summary Update a coreRecoveryRunLog
   * @request PUT:/api/v1/core-recovery-run-log/{id}
   * @secure
   */
  export namespace CoreRecoveryRunLogControllerUpdate {
    export type RequestParams = {
      /** CoreRecoveryRunLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCoreRecoveryRunLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreRecoveryRunLog;
  }

  /**
   * No description
   * @tags coreRecoveryRunLog
   * @name CoreRecoveryRunLogControllerRemove
   * @summary Delete a coreRecoveryRunLog
   * @request DELETE:/api/v1/core-recovery-run-log/{id}
   * @secure
   */
  export namespace CoreRecoveryRunLogControllerRemove {
    export type RequestParams = {
      /** CoreRecoveryRunLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags fractureCount
   * @name FractureCountControllerCreate
   * @summary Create a new fractureCount
   * @request POST:/api/v1/fracture-count
   * @secure
   */
  export namespace FractureCountControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFractureCountDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCount;
  }

  /**
   * No description
   * @tags fractureCount
   * @name FractureCountControllerFindAll
   * @summary Get all fractureCounts with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/fracture-count
   * @secure
   */
  export namespace FractureCountControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FractureCountControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FractureCount[];
    };
  }

  /**
   * No description
   * @tags fractureCount
   * @name FractureCountControllerFindOne
   * @summary Get a fractureCount by id
   * @request GET:/api/v1/fracture-count/{id}
   * @secure
   */
  export namespace FractureCountControllerFindOne {
    export type RequestParams = {
      /** FractureCountId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCount;
  }

  /**
   * No description
   * @tags fractureCount
   * @name FractureCountControllerUpdate
   * @summary Update a fractureCount
   * @request PUT:/api/v1/fracture-count/{id}
   * @secure
   */
  export namespace FractureCountControllerUpdate {
    export type RequestParams = {
      /** FractureCountId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFractureCountDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCount;
  }

  /**
   * No description
   * @tags fractureCount
   * @name FractureCountControllerRemove
   * @summary Delete a fractureCount
   * @request DELETE:/api/v1/fracture-count/{id}
   * @secure
   */
  export namespace FractureCountControllerRemove {
    export type RequestParams = {
      /** FractureCountId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags fractureCountLog
   * @name FractureCountLogControllerCreate
   * @summary Create a new fractureCountLog
   * @request POST:/api/v1/fracture-count-log
   * @secure
   */
  export namespace FractureCountLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFractureCountLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountLog;
  }

  /**
   * No description
   * @tags fractureCountLog
   * @name FractureCountLogControllerFindAll
   * @summary Get all fractureCountLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/fracture-count-log
   * @secure
   */
  export namespace FractureCountLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FractureCountLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FractureCountLog[];
    };
  }

  /**
   * No description
   * @tags fractureCountLog
   * @name FractureCountLogControllerFindOne
   * @summary Get a fractureCountLog by id
   * @request GET:/api/v1/fracture-count-log/{id}
   * @secure
   */
  export namespace FractureCountLogControllerFindOne {
    export type RequestParams = {
      /** FractureCountLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountLog;
  }

  /**
   * No description
   * @tags fractureCountLog
   * @name FractureCountLogControllerUpdate
   * @summary Update a fractureCountLog
   * @request PUT:/api/v1/fracture-count-log/{id}
   * @secure
   */
  export namespace FractureCountLogControllerUpdate {
    export type RequestParams = {
      /** FractureCountLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFractureCountLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountLog;
  }

  /**
   * No description
   * @tags fractureCountLog
   * @name FractureCountLogControllerRemove
   * @summary Delete a fractureCountLog
   * @request DELETE:/api/v1/fracture-count-log/{id}
   * @secure
   */
  export namespace FractureCountLogControllerRemove {
    export type RequestParams = {
      /** FractureCountLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags magSus
   * @name MagSusControllerCreate
   * @summary Create a new magSus
   * @request POST:/api/v1/mag-sus
   * @secure
   */
  export namespace MagSusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMagSusDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagSus;
  }

  /**
   * No description
   * @tags magSus
   * @name MagSusControllerFindAll
   * @summary Get all magSuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/mag-sus
   * @secure
   */
  export namespace MagSusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MagSusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MagSus[];
    };
  }

  /**
   * No description
   * @tags magSus
   * @name MagSusControllerFindOne
   * @summary Get a magSus by id
   * @request GET:/api/v1/mag-sus/{id}
   * @secure
   */
  export namespace MagSusControllerFindOne {
    export type RequestParams = {
      /** MagSusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MagSus;
  }

  /**
   * No description
   * @tags magSus
   * @name MagSusControllerUpdate
   * @summary Update a magSus
   * @request PUT:/api/v1/mag-sus/{id}
   * @secure
   */
  export namespace MagSusControllerUpdate {
    export type RequestParams = {
      /** MagSusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMagSusDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagSus;
  }

  /**
   * No description
   * @tags magSus
   * @name MagSusControllerRemove
   * @summary Delete a magSus
   * @request DELETE:/api/v1/mag-sus/{id}
   * @secure
   */
  export namespace MagSusControllerRemove {
    export type RequestParams = {
      /** MagSusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags magSusLog
   * @name MagSusLogControllerCreate
   * @summary Create a new magSusLog
   * @request POST:/api/v1/mag-sus-log
   * @secure
   */
  export namespace MagSusLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMagSusLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagSusLog;
  }

  /**
   * No description
   * @tags magSusLog
   * @name MagSusLogControllerFindAll
   * @summary Get all magSusLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/mag-sus-log
   * @secure
   */
  export namespace MagSusLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MagSusLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MagSusLog[];
    };
  }

  /**
   * No description
   * @tags magSusLog
   * @name MagSusLogControllerFindOne
   * @summary Get a magSusLog by id
   * @request GET:/api/v1/mag-sus-log/{id}
   * @secure
   */
  export namespace MagSusLogControllerFindOne {
    export type RequestParams = {
      /** MagSusLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MagSusLog;
  }

  /**
   * No description
   * @tags magSusLog
   * @name MagSusLogControllerUpdate
   * @summary Update a magSusLog
   * @request PUT:/api/v1/mag-sus-log/{id}
   * @secure
   */
  export namespace MagSusLogControllerUpdate {
    export type RequestParams = {
      /** MagSusLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMagSusLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagSusLog;
  }

  /**
   * No description
   * @tags magSusLog
   * @name MagSusLogControllerRemove
   * @summary Delete a magSusLog
   * @request DELETE:/api/v1/mag-sus-log/{id}
   * @secure
   */
  export namespace MagSusLogControllerRemove {
    export type RequestParams = {
      /** MagSusLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rockMechanic
   * @name RockMechanicControllerCreate
   * @summary Create a new rockMechanic
   * @request POST:/api/v1/rock-mechanic
   * @secure
   */
  export namespace RockMechanicControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRockMechanicDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockMechanic;
  }

  /**
   * No description
   * @tags rockMechanic
   * @name RockMechanicControllerFindAll
   * @summary Get all rockMechanics with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/rock-mechanic
   * @secure
   */
  export namespace RockMechanicControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RockMechanicControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RockMechanic[];
    };
  }

  /**
   * No description
   * @tags rockMechanic
   * @name RockMechanicControllerFindOne
   * @summary Get a rockMechanic by id
   * @request GET:/api/v1/rock-mechanic/{id}
   * @secure
   */
  export namespace RockMechanicControllerFindOne {
    export type RequestParams = {
      /** RockMechanicId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RockMechanic;
  }

  /**
   * No description
   * @tags rockMechanic
   * @name RockMechanicControllerUpdate
   * @summary Update a rockMechanic
   * @request PUT:/api/v1/rock-mechanic/{id}
   * @secure
   */
  export namespace RockMechanicControllerUpdate {
    export type RequestParams = {
      /** RockMechanicId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRockMechanicDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockMechanic;
  }

  /**
   * No description
   * @tags rockMechanic
   * @name RockMechanicControllerRemove
   * @summary Delete a rockMechanic
   * @request DELETE:/api/v1/rock-mechanic/{id}
   * @secure
   */
  export namespace RockMechanicControllerRemove {
    export type RequestParams = {
      /** RockMechanicId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rockMechanicLog
   * @name RockMechanicLogControllerCreate
   * @summary Create a new rockMechanicLog
   * @request POST:/api/v1/rock-mechanic-log
   * @secure
   */
  export namespace RockMechanicLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRockMechanicLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockMechanicLog;
  }

  /**
   * No description
   * @tags rockMechanicLog
   * @name RockMechanicLogControllerFindAll
   * @summary Get all rockMechanicLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/rock-mechanic-log
   * @secure
   */
  export namespace RockMechanicLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RockMechanicLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RockMechanicLog[];
    };
  }

  /**
   * No description
   * @tags rockMechanicLog
   * @name RockMechanicLogControllerFindOne
   * @summary Get a rockMechanicLog by id
   * @request GET:/api/v1/rock-mechanic-log/{id}
   * @secure
   */
  export namespace RockMechanicLogControllerFindOne {
    export type RequestParams = {
      /** RockMechanicLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RockMechanicLog;
  }

  /**
   * No description
   * @tags rockMechanicLog
   * @name RockMechanicLogControllerUpdate
   * @summary Update a rockMechanicLog
   * @request PUT:/api/v1/rock-mechanic-log/{id}
   * @secure
   */
  export namespace RockMechanicLogControllerUpdate {
    export type RequestParams = {
      /** RockMechanicLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRockMechanicLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockMechanicLog;
  }

  /**
   * No description
   * @tags rockMechanicLog
   * @name RockMechanicLogControllerRemove
   * @summary Delete a rockMechanicLog
   * @request DELETE:/api/v1/rock-mechanic-log/{id}
   * @secure
   */
  export namespace RockMechanicLogControllerRemove {
    export type RequestParams = {
      /** RockMechanicLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rockQualityDesignation
   * @name RockQualityDesignationControllerCreate
   * @summary Create a new rockQualityDesignation
   * @request POST:/api/v1/rock-quality-designation
   * @secure
   */
  export namespace RockQualityDesignationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRockQualityDesignationDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockQualityDesignation;
  }

  /**
   * No description
   * @tags rockQualityDesignation
   * @name RockQualityDesignationControllerFindAll
   * @summary Get all rockQualityDesignations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/rock-quality-designation
   * @secure
   */
  export namespace RockQualityDesignationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RockQualityDesignationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RockQualityDesignation[];
    };
  }

  /**
   * No description
   * @tags rockQualityDesignation
   * @name RockQualityDesignationControllerFindOne
   * @summary Get a rockQualityDesignation by id
   * @request GET:/api/v1/rock-quality-designation/{id}
   * @secure
   */
  export namespace RockQualityDesignationControllerFindOne {
    export type RequestParams = {
      /** RockQualityDesignationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RockQualityDesignation;
  }

  /**
   * No description
   * @tags rockQualityDesignation
   * @name RockQualityDesignationControllerUpdate
   * @summary Update a rockQualityDesignation
   * @request PUT:/api/v1/rock-quality-designation/{id}
   * @secure
   */
  export namespace RockQualityDesignationControllerUpdate {
    export type RequestParams = {
      /** RockQualityDesignationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRockQualityDesignationDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockQualityDesignation;
  }

  /**
   * No description
   * @tags rockQualityDesignation
   * @name RockQualityDesignationControllerRemove
   * @summary Delete a rockQualityDesignation
   * @request DELETE:/api/v1/rock-quality-designation/{id}
   * @secure
   */
  export namespace RockQualityDesignationControllerRemove {
    export type RequestParams = {
      /** RockQualityDesignationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rockQualityDesignationLog
   * @name RockQualityDesignationLogControllerCreate
   * @summary Create a new rockQualityDesignationLog
   * @request POST:/api/v1/rock-quality-designation-log
   * @secure
   */
  export namespace RockQualityDesignationLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRockQualityDesignationLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockQualityDesignationLog;
  }

  /**
   * No description
   * @tags rockQualityDesignationLog
   * @name RockQualityDesignationLogControllerFindAll
   * @summary Get all rockQualityDesignationLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/rock-quality-designation-log
   * @secure
   */
  export namespace RockQualityDesignationLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RockQualityDesignationLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RockQualityDesignationLog[];
    };
  }

  /**
   * No description
   * @tags rockQualityDesignationLog
   * @name RockQualityDesignationLogControllerFindOne
   * @summary Get a rockQualityDesignationLog by id
   * @request GET:/api/v1/rock-quality-designation-log/{id}
   * @secure
   */
  export namespace RockQualityDesignationLogControllerFindOne {
    export type RequestParams = {
      /** RockQualityDesignationLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RockQualityDesignationLog;
  }

  /**
   * No description
   * @tags rockQualityDesignationLog
   * @name RockQualityDesignationLogControllerUpdate
   * @summary Update a rockQualityDesignationLog
   * @request PUT:/api/v1/rock-quality-designation-log/{id}
   * @secure
   */
  export namespace RockQualityDesignationLogControllerUpdate {
    export type RequestParams = {
      /** RockQualityDesignationLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRockQualityDesignationLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockQualityDesignationLog;
  }

  /**
   * No description
   * @tags rockQualityDesignationLog
   * @name RockQualityDesignationLogControllerRemove
   * @summary Delete a rockQualityDesignationLog
   * @request DELETE:/api/v1/rock-quality-designation-log/{id}
   * @secure
   */
  export namespace RockQualityDesignationLogControllerRemove {
    export type RequestParams = {
      /** RockQualityDesignationLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags specificGravityPt
   * @name SpecificGravityPtControllerCreate
   * @summary Create a new specificGravityPt
   * @request POST:/api/v1/specific-gravity-pt
   * @secure
   */
  export namespace SpecificGravityPtControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSpecificGravityPtDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpecificGravityPt;
  }

  /**
   * No description
   * @tags specificGravityPt
   * @name SpecificGravityPtControllerFindAll
   * @summary Get all specificGravityPts with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/specific-gravity-pt
   * @secure
   */
  export namespace SpecificGravityPtControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SpecificGravityPtControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SpecificGravityPt[];
    };
  }

  /**
   * No description
   * @tags specificGravityPt
   * @name SpecificGravityPtControllerFindOne
   * @summary Get a specificGravityPt by id
   * @request GET:/api/v1/specific-gravity-pt/{id}
   * @secure
   */
  export namespace SpecificGravityPtControllerFindOne {
    export type RequestParams = {
      /** SpecificGravityPtId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpecificGravityPt;
  }

  /**
   * No description
   * @tags specificGravityPt
   * @name SpecificGravityPtControllerUpdate
   * @summary Update a specificGravityPt
   * @request PUT:/api/v1/specific-gravity-pt/{id}
   * @secure
   */
  export namespace SpecificGravityPtControllerUpdate {
    export type RequestParams = {
      /** SpecificGravityPtId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSpecificGravityPtDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpecificGravityPt;
  }

  /**
   * No description
   * @tags specificGravityPt
   * @name SpecificGravityPtControllerRemove
   * @summary Delete a specificGravityPt
   * @request DELETE:/api/v1/specific-gravity-pt/{id}
   * @secure
   */
  export namespace SpecificGravityPtControllerRemove {
    export type RequestParams = {
      /** SpecificGravityPtId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags specificGravityPtLog
   * @name SpecificGravityPtLogControllerCreate
   * @summary Create a new specificGravityPtLog
   * @request POST:/api/v1/specific-gravity-pt-log
   * @secure
   */
  export namespace SpecificGravityPtLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSpecificGravityPtLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpecificGravityPtLog;
  }

  /**
   * No description
   * @tags specificGravityPtLog
   * @name SpecificGravityPtLogControllerFindAll
   * @summary Get all specificGravityPtLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/specific-gravity-pt-log
   * @secure
   */
  export namespace SpecificGravityPtLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SpecificGravityPtLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SpecificGravityPtLog[];
    };
  }

  /**
   * No description
   * @tags specificGravityPtLog
   * @name SpecificGravityPtLogControllerFindOne
   * @summary Get a specificGravityPtLog by id
   * @request GET:/api/v1/specific-gravity-pt-log/{id}
   * @secure
   */
  export namespace SpecificGravityPtLogControllerFindOne {
    export type RequestParams = {
      /** SpecificGravityPtLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpecificGravityPtLog;
  }

  /**
   * No description
   * @tags specificGravityPtLog
   * @name SpecificGravityPtLogControllerUpdate
   * @summary Update a specificGravityPtLog
   * @request PUT:/api/v1/specific-gravity-pt-log/{id}
   * @secure
   */
  export namespace SpecificGravityPtLogControllerUpdate {
    export type RequestParams = {
      /** SpecificGravityPtLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSpecificGravityPtLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpecificGravityPtLog;
  }

  /**
   * No description
   * @tags specificGravityPtLog
   * @name SpecificGravityPtLogControllerRemove
   * @summary Delete a specificGravityPtLog
   * @request DELETE:/api/v1/specific-gravity-pt-log/{id}
   * @secure
   */
  export namespace SpecificGravityPtLogControllerRemove {
    export type RequestParams = {
      /** SpecificGravityPtLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags labDispatch
   * @name LabDispatchControllerCreate
   * @summary Create a new labDispatch
   * @request POST:/api/v1/lab-dispatch
   * @secure
   */
  export namespace LabDispatchControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLabDispatchDto;
    export type RequestHeaders = {};
    export type ResponseBody = LabDispatch;
  }

  /**
   * No description
   * @tags labDispatch
   * @name LabDispatchControllerFindAll
   * @summary Get all labDispatchs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lab-dispatch
   * @secure
   */
  export namespace LabDispatchControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LabDispatchControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LabDispatch[];
    };
  }

  /**
   * No description
   * @tags labDispatch
   * @name LabDispatchControllerFindOne
   * @summary Get a labDispatch by id
   * @request GET:/api/v1/lab-dispatch/{id}
   * @secure
   */
  export namespace LabDispatchControllerFindOne {
    export type RequestParams = {
      /** LabDispatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LabDispatch;
  }

  /**
   * No description
   * @tags labDispatch
   * @name LabDispatchControllerUpdate
   * @summary Update a labDispatch
   * @request PUT:/api/v1/lab-dispatch/{id}
   * @secure
   */
  export namespace LabDispatchControllerUpdate {
    export type RequestParams = {
      /** LabDispatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLabDispatchDto;
    export type RequestHeaders = {};
    export type ResponseBody = LabDispatch;
  }

  /**
   * No description
   * @tags labDispatch
   * @name LabDispatchControllerRemove
   * @summary Delete a labDispatch
   * @request DELETE:/api/v1/lab-dispatch/{id}
   * @secure
   */
  export namespace LabDispatchControllerRemove {
    export type RequestParams = {
      /** LabDispatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags ptSample
   * @name PtSampleControllerCreate
   * @summary Create a new ptSample
   * @request POST:/api/v1/pt-sample
   * @secure
   */
  export namespace PtSampleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePtSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = PtSample;
  }

  /**
   * No description
   * @tags ptSample
   * @name PtSampleControllerFindAll
   * @summary Get all ptSamples with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pt-sample
   * @secure
   */
  export namespace PtSampleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PtSampleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PtSample[];
    };
  }

  /**
   * No description
   * @tags ptSample
   * @name PtSampleControllerFindOne
   * @summary Get a ptSample by id
   * @request GET:/api/v1/pt-sample/{id}
   * @secure
   */
  export namespace PtSampleControllerFindOne {
    export type RequestParams = {
      /** PtSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PtSample;
  }

  /**
   * No description
   * @tags ptSample
   * @name PtSampleControllerUpdate
   * @summary Update a ptSample
   * @request PUT:/api/v1/pt-sample/{id}
   * @secure
   */
  export namespace PtSampleControllerUpdate {
    export type RequestParams = {
      /** PtSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePtSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = PtSample;
  }

  /**
   * No description
   * @tags ptSample
   * @name PtSampleControllerRemove
   * @summary Delete a ptSample
   * @request DELETE:/api/v1/pt-sample/{id}
   * @secure
   */
  export namespace PtSampleControllerRemove {
    export type RequestParams = {
      /** PtSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags ptSampleQc
   * @name PtSampleQcControllerCreate
   * @summary Create a new ptSampleQc
   * @request POST:/api/v1/pt-sample-qc
   * @secure
   */
  export namespace PtSampleQcControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePtSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = PtSampleQc;
  }

  /**
   * No description
   * @tags ptSampleQc
   * @name PtSampleQcControllerFindAll
   * @summary Get all ptSampleQcs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pt-sample-qc
   * @secure
   */
  export namespace PtSampleQcControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PtSampleQcControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PtSampleQc[];
    };
  }

  /**
   * No description
   * @tags ptSampleQc
   * @name PtSampleQcControllerFindOne
   * @summary Get a ptSampleQc by id
   * @request GET:/api/v1/pt-sample-qc/{id}
   * @secure
   */
  export namespace PtSampleQcControllerFindOne {
    export type RequestParams = {
      /** PtSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PtSampleQc;
  }

  /**
   * No description
   * @tags ptSampleQc
   * @name PtSampleQcControllerUpdate
   * @summary Update a ptSampleQc
   * @request PUT:/api/v1/pt-sample-qc/{id}
   * @secure
   */
  export namespace PtSampleQcControllerUpdate {
    export type RequestParams = {
      /** PtSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePtSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = PtSampleQc;
  }

  /**
   * No description
   * @tags ptSampleQc
   * @name PtSampleQcControllerRemove
   * @summary Delete a ptSampleQc
   * @request DELETE:/api/v1/pt-sample-qc/{id}
   * @secure
   */
  export namespace PtSampleQcControllerRemove {
    export type RequestParams = {
      /** PtSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sample
   * @name SampleControllerCreate
   * @summary Create a new sample
   * @request POST:/api/v1/sample
   * @secure
   */
  export namespace SampleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = Sample;
  }

  /**
   * No description
   * @tags sample
   * @name SampleControllerFindAll
   * @summary Get all samples with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample
   * @secure
   */
  export namespace SampleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Sample[];
    };
  }

  /**
   * No description
   * @tags sample
   * @name SampleControllerFindOne
   * @summary Get a sample by id
   * @request GET:/api/v1/sample/{id}
   * @secure
   */
  export namespace SampleControllerFindOne {
    export type RequestParams = {
      /** SampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Sample;
  }

  /**
   * No description
   * @tags sample
   * @name SampleControllerUpdate
   * @summary Update a sample
   * @request PUT:/api/v1/sample/{id}
   * @secure
   */
  export namespace SampleControllerUpdate {
    export type RequestParams = {
      /** SampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = Sample;
  }

  /**
   * No description
   * @tags sample
   * @name SampleControllerRemove
   * @summary Delete a sample
   * @request DELETE:/api/v1/sample/{id}
   * @secure
   */
  export namespace SampleControllerRemove {
    export type RequestParams = {
      /** SampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleDispatch
   * @name SampleDispatchControllerCreate
   * @summary Create a new sampleDispatch
   * @request POST:/api/v1/sample-dispatch
   * @secure
   */
  export namespace SampleDispatchControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleDispatchDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleDispatch;
  }

  /**
   * No description
   * @tags sampleDispatch
   * @name SampleDispatchControllerFindAll
   * @summary Get all sampleDispatchs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-dispatch
   * @secure
   */
  export namespace SampleDispatchControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleDispatchControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleDispatch[];
    };
  }

  /**
   * No description
   * @tags sampleDispatch
   * @name SampleDispatchControllerFindOne
   * @summary Get a sampleDispatch by id
   * @request GET:/api/v1/sample-dispatch/{id}
   * @secure
   */
  export namespace SampleDispatchControllerFindOne {
    export type RequestParams = {
      /** SampleDispatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleDispatch;
  }

  /**
   * No description
   * @tags sampleDispatch
   * @name SampleDispatchControllerUpdate
   * @summary Update a sampleDispatch
   * @request PUT:/api/v1/sample-dispatch/{id}
   * @secure
   */
  export namespace SampleDispatchControllerUpdate {
    export type RequestParams = {
      /** SampleDispatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleDispatchDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleDispatch;
  }

  /**
   * No description
   * @tags sampleDispatch
   * @name SampleDispatchControllerRemove
   * @summary Delete a sampleDispatch
   * @request DELETE:/api/v1/sample-dispatch/{id}
   * @secure
   */
  export namespace SampleDispatchControllerRemove {
    export type RequestParams = {
      /** SampleDispatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleIndex
   * @name SampleIndexControllerCreate
   * @summary Create a new sampleIndex
   * @request POST:/api/v1/sample-index
   * @secure
   */
  export namespace SampleIndexControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleIndexDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleIndex;
  }

  /**
   * No description
   * @tags sampleIndex
   * @name SampleIndexControllerFindAll
   * @summary Get all sampleIndexs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-index
   * @secure
   */
  export namespace SampleIndexControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleIndexControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleIndex[];
    };
  }

  /**
   * No description
   * @tags sampleIndex
   * @name SampleIndexControllerFindOne
   * @summary Get a sampleIndex by id
   * @request GET:/api/v1/sample-index/{id}
   * @secure
   */
  export namespace SampleIndexControllerFindOne {
    export type RequestParams = {
      /** SampleIndexId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleIndex;
  }

  /**
   * No description
   * @tags sampleIndex
   * @name SampleIndexControllerUpdate
   * @summary Update a sampleIndex
   * @request PUT:/api/v1/sample-index/{id}
   * @secure
   */
  export namespace SampleIndexControllerUpdate {
    export type RequestParams = {
      /** SampleIndexId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleIndexDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleIndex;
  }

  /**
   * No description
   * @tags sampleIndex
   * @name SampleIndexControllerRemove
   * @summary Delete a sampleIndex
   * @request DELETE:/api/v1/sample-index/{id}
   * @secure
   */
  export namespace SampleIndexControllerRemove {
    export type RequestParams = {
      /** SampleIndexId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleQc
   * @name SampleQcControllerCreate
   * @summary Create a new sampleQc
   * @request POST:/api/v1/sample-qc
   * @secure
   */
  export namespace SampleQcControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleQc;
  }

  /**
   * No description
   * @tags sampleQc
   * @name SampleQcControllerFindAll
   * @summary Get all sampleQcs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-qc
   * @secure
   */
  export namespace SampleQcControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleQcControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleQc[];
    };
  }

  /**
   * No description
   * @tags sampleQc
   * @name SampleQcControllerFindOne
   * @summary Get a sampleQc by id
   * @request GET:/api/v1/sample-qc/{id}
   * @secure
   */
  export namespace SampleQcControllerFindOne {
    export type RequestParams = {
      /** SampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleQc;
  }

  /**
   * No description
   * @tags sampleQc
   * @name SampleQcControllerUpdate
   * @summary Update a sampleQc
   * @request PUT:/api/v1/sample-qc/{id}
   * @secure
   */
  export namespace SampleQcControllerUpdate {
    export type RequestParams = {
      /** SampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleQc;
  }

  /**
   * No description
   * @tags sampleQc
   * @name SampleQcControllerRemove
   * @summary Delete a sampleQc
   * @request DELETE:/api/v1/sample-qc/{id}
   * @secure
   */
  export namespace SampleQcControllerRemove {
    export type RequestParams = {
      /** SampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleRegister
   * @name SampleRegisterControllerCreate
   * @summary Create a new sampleRegister
   * @request POST:/api/v1/sample-register
   * @secure
   */
  export namespace SampleRegisterControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleRegisterDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleRegister;
  }

  /**
   * No description
   * @tags sampleRegister
   * @name SampleRegisterControllerFindAll
   * @summary Get all sampleRegisters with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-register
   * @secure
   */
  export namespace SampleRegisterControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleRegisterControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleRegister[];
    };
  }

  /**
   * No description
   * @tags sampleRegister
   * @name SampleRegisterControllerFindOne
   * @summary Get a sampleRegister by id
   * @request GET:/api/v1/sample-register/{id}
   * @secure
   */
  export namespace SampleRegisterControllerFindOne {
    export type RequestParams = {
      /** SampleRegisterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleRegister;
  }

  /**
   * No description
   * @tags sampleRegister
   * @name SampleRegisterControllerUpdate
   * @summary Update a sampleRegister
   * @request PUT:/api/v1/sample-register/{id}
   * @secure
   */
  export namespace SampleRegisterControllerUpdate {
    export type RequestParams = {
      /** SampleRegisterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleRegisterDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleRegister;
  }

  /**
   * No description
   * @tags sampleRegister
   * @name SampleRegisterControllerRemove
   * @summary Delete a sampleRegister
   * @request DELETE:/api/v1/sample-register/{id}
   * @secure
   */
  export namespace SampleRegisterControllerRemove {
    export type RequestParams = {
      /** SampleRegisterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags standardSample
   * @name StandardSampleControllerCreate
   * @summary Create a new standardSample
   * @request POST:/api/v1/standard-sample
   * @secure
   */
  export namespace StandardSampleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStandardSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSample;
  }

  /**
   * No description
   * @tags standardSample
   * @name StandardSampleControllerFindAll
   * @summary Get all standardSamples with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/standard-sample
   * @secure
   */
  export namespace StandardSampleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StandardSampleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StandardSample[];
    };
  }

  /**
   * No description
   * @tags standardSample
   * @name StandardSampleControllerFindOne
   * @summary Get a standardSample by id
   * @request GET:/api/v1/standard-sample/{id}
   * @secure
   */
  export namespace StandardSampleControllerFindOne {
    export type RequestParams = {
      /** StandardSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSample;
  }

  /**
   * No description
   * @tags standardSample
   * @name StandardSampleControllerUpdate
   * @summary Update a standardSample
   * @request PUT:/api/v1/standard-sample/{id}
   * @secure
   */
  export namespace StandardSampleControllerUpdate {
    export type RequestParams = {
      /** StandardSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStandardSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSample;
  }

  /**
   * No description
   * @tags standardSample
   * @name StandardSampleControllerRemove
   * @summary Delete a standardSample
   * @request DELETE:/api/v1/standard-sample/{id}
   * @secure
   */
  export namespace StandardSampleControllerRemove {
    export type RequestParams = {
      /** StandardSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags standardSampleQc
   * @name StandardSampleQcControllerCreate
   * @summary Create a new standardSampleQc
   * @request POST:/api/v1/standard-sample-qc
   * @secure
   */
  export namespace StandardSampleQcControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStandardSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSampleQc;
  }

  /**
   * No description
   * @tags standardSampleQc
   * @name StandardSampleQcControllerFindAll
   * @summary Get all standardSampleQcs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/standard-sample-qc
   * @secure
   */
  export namespace StandardSampleQcControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StandardSampleQcControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StandardSampleQc[];
    };
  }

  /**
   * No description
   * @tags standardSampleQc
   * @name StandardSampleQcControllerFindOne
   * @summary Get a standardSampleQc by id
   * @request GET:/api/v1/standard-sample-qc/{id}
   * @secure
   */
  export namespace StandardSampleQcControllerFindOne {
    export type RequestParams = {
      /** StandardSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSampleQc;
  }

  /**
   * No description
   * @tags standardSampleQc
   * @name StandardSampleQcControllerUpdate
   * @summary Update a standardSampleQc
   * @request PUT:/api/v1/standard-sample-qc/{id}
   * @secure
   */
  export namespace StandardSampleQcControllerUpdate {
    export type RequestParams = {
      /** StandardSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStandardSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSampleQc;
  }

  /**
   * No description
   * @tags standardSampleQc
   * @name StandardSampleQcControllerRemove
   * @summary Delete a standardSampleQc
   * @request DELETE:/api/v1/standard-sample-qc/{id}
   * @secure
   */
  export namespace StandardSampleQcControllerRemove {
    export type RequestParams = {
      /** StandardSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags xrfSample
   * @name XrfSampleControllerCreate
   * @summary Create a new xrfSample
   * @request POST:/api/v1/xrf-sample
   * @secure
   */
  export namespace XrfSampleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateXrfSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfSample;
  }

  /**
   * No description
   * @tags xrfSample
   * @name XrfSampleControllerFindAll
   * @summary Get all xrfSamples with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/xrf-sample
   * @secure
   */
  export namespace XrfSampleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: XrfSampleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: XrfSample[];
    };
  }

  /**
   * No description
   * @tags xrfSample
   * @name XrfSampleControllerFindOne
   * @summary Get a xrfSample by id
   * @request GET:/api/v1/xrf-sample/{id}
   * @secure
   */
  export namespace XrfSampleControllerFindOne {
    export type RequestParams = {
      /** XrfSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = XrfSample;
  }

  /**
   * No description
   * @tags xrfSample
   * @name XrfSampleControllerUpdate
   * @summary Update a xrfSample
   * @request PUT:/api/v1/xrf-sample/{id}
   * @secure
   */
  export namespace XrfSampleControllerUpdate {
    export type RequestParams = {
      /** XrfSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateXrfSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfSample;
  }

  /**
   * No description
   * @tags xrfSample
   * @name XrfSampleControllerRemove
   * @summary Delete a xrfSample
   * @request DELETE:/api/v1/xrf-sample/{id}
   * @secure
   */
  export namespace XrfSampleControllerRemove {
    export type RequestParams = {
      /** XrfSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags xrfSampleQc
   * @name XrfSampleQcControllerCreate
   * @summary Create a new xrfSampleQc
   * @request POST:/api/v1/xrf-sample-qc
   * @secure
   */
  export namespace XrfSampleQcControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateXrfSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfSampleQc;
  }

  /**
   * No description
   * @tags xrfSampleQc
   * @name XrfSampleQcControllerFindAll
   * @summary Get all xrfSampleQcs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/xrf-sample-qc
   * @secure
   */
  export namespace XrfSampleQcControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: XrfSampleQcControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: XrfSampleQc[];
    };
  }

  /**
   * No description
   * @tags xrfSampleQc
   * @name XrfSampleQcControllerFindOne
   * @summary Get a xrfSampleQc by id
   * @request GET:/api/v1/xrf-sample-qc/{id}
   * @secure
   */
  export namespace XrfSampleQcControllerFindOne {
    export type RequestParams = {
      /** XrfSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = XrfSampleQc;
  }

  /**
   * No description
   * @tags xrfSampleQc
   * @name XrfSampleQcControllerUpdate
   * @summary Update a xrfSampleQc
   * @request PUT:/api/v1/xrf-sample-qc/{id}
   * @secure
   */
  export namespace XrfSampleQcControllerUpdate {
    export type RequestParams = {
      /** XrfSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateXrfSampleQcDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfSampleQc;
  }

  /**
   * No description
   * @tags xrfSampleQc
   * @name XrfSampleQcControllerRemove
   * @summary Delete a xrfSampleQc
   * @request DELETE:/api/v1/xrf-sample-qc/{id}
   * @secure
   */
  export namespace XrfSampleQcControllerRemove {
    export type RequestParams = {
      /** XrfSampleQcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags xrfStandardSample
   * @name XrfStandardSampleControllerCreate
   * @summary Create a new xrfStandardSample
   * @request POST:/api/v1/xrf-standard-sample
   * @secure
   */
  export namespace XrfStandardSampleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateXrfStandardSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfStandardSample;
  }

  /**
   * No description
   * @tags xrfStandardSample
   * @name XrfStandardSampleControllerFindAll
   * @summary Get all xrfStandardSamples with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/xrf-standard-sample
   * @secure
   */
  export namespace XrfStandardSampleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: XrfStandardSampleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: XrfStandardSample[];
    };
  }

  /**
   * No description
   * @tags xrfStandardSample
   * @name XrfStandardSampleControllerFindOne
   * @summary Get a xrfStandardSample by id
   * @request GET:/api/v1/xrf-standard-sample/{id}
   * @secure
   */
  export namespace XrfStandardSampleControllerFindOne {
    export type RequestParams = {
      /** XrfStandardSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = XrfStandardSample;
  }

  /**
   * No description
   * @tags xrfStandardSample
   * @name XrfStandardSampleControllerUpdate
   * @summary Update a xrfStandardSample
   * @request PUT:/api/v1/xrf-standard-sample/{id}
   * @secure
   */
  export namespace XrfStandardSampleControllerUpdate {
    export type RequestParams = {
      /** XrfStandardSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateXrfStandardSampleDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfStandardSample;
  }

  /**
   * No description
   * @tags xrfStandardSample
   * @name XrfStandardSampleControllerRemove
   * @summary Delete a xrfStandardSample
   * @request DELETE:/api/v1/xrf-standard-sample/{id}
   * @secure
   */
  export namespace XrfStandardSampleControllerRemove {
    export type RequestParams = {
      /** XrfStandardSampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags SamplesAll Upsert
   * @name SamplesAllControllerFindAll
   * @summary Get all samples with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/api/samples
   * @secure
   */
  export namespace SamplesAllControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SamplesAllControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AllSamples[];
    };
  }

  /**
   * No description
   * @tags SamplesAll Upsert
   * @name SamplesAllControllerGetLatestSampleIdByPrefix
   * @summary Get the latest SampleID that starts with a given prefix
   * @request GET:/api/v1/api/samples/latest-sample-id
   * @secure
   */
  export namespace SamplesAllControllerGetLatestSampleIdByPrefix {
    export type RequestParams = {};
    export type RequestQuery = {
      /** The prefix to search for in SampleID */
      prefix: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = string;
  }

  /**
   * No description
   * @tags SamplesAll Upsert
   * @name SamplesAllControllerFindOne
   * @summary Get a sample by id
   * @request GET:/api/v1/api/samples/{id}
   * @secure
   */
  export namespace SamplesAllControllerFindOne {
    export type RequestParams = {
      /** SampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AllSamples;
  }

  /**
   * No description
   * @tags SamplesAll Upsert
   * @name SamplesAllControllerUpdate
   * @summary Update a sample
   * @request PUT:/api/v1/api/samples/{id}
   * @secure
   */
  export namespace SamplesAllControllerUpdate {
    export type RequestParams = {
      /** SampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAllSamplesDto;
    export type RequestHeaders = {};
    export type ResponseBody = AllSamples;
  }

  /**
   * No description
   * @tags SamplesAll Upsert
   * @name SamplesAllControllerRemove
   * @summary Delete a sample
   * @request DELETE:/api/v1/api/samples/{id}
   * @secure
   */
  export namespace SamplesAllControllerRemove {
    export type RequestParams = {
      /** SampleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags SamplesAll Upsert
   * @name SamplesAllControllerBulkUpsert
   * @summary Bulk create or update samples (upsert) - Routes to appropriate Sample.* tables
   * @request POST:/api/v1/api/samples/bulk-upsert
   * @secure
   */
  export namespace SamplesAllControllerBulkUpsert {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = AllSamples[];
    export type RequestHeaders = {};
    export type ResponseBody = AllSamples[];
  }

  /**
   * @description Returns notifications formatted for frontend display with relative time strings
   * @tags notifications
   * @name NotificationControllerFindAllFormatted
   * @summary Get all notifications with formatted dates
   * @request GET:/api/v1/notifications
   */
  export namespace NotificationControllerFindAllFormatted {
    export type RequestParams = {};
    export type RequestQuery = {
      /** Filter by user ID */
      userId?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = NotificationResponseDto[];
  }

  /**
   * No description
   * @tags notifications
   * @name NotificationControllerCreate
   * @summary Create a new notification
   * @request POST:/api/v1/notifications
   * @secure
   */
  export namespace NotificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateNotificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Notification;
  }

  /**
   * @description Returns paginated notifications with full entity data
   * @tags notifications
   * @name NotificationControllerFindAll
   * @summary Get notifications with pagination, filtering, and sorting
   * @request GET:/api/v1/notifications/paginated
   * @secure
   */
  export namespace NotificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: NotificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Notification[];
    };
  }

  /**
   * No description
   * @tags notifications
   * @name NotificationControllerGetUnreadCount
   * @summary Get unread notification count for a user
   * @request GET:/api/v1/notifications/unread/count
   * @secure
   */
  export namespace NotificationControllerGetUnreadCount {
    export type RequestParams = {};
    export type RequestQuery = {
      /** User ID */
      userId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = {
      /** @example 5 */
      count?: number;
    };
  }

  /**
   * No description
   * @tags notifications
   * @name NotificationControllerMarkAllAsRead
   * @summary Mark all notifications as read for a user
   * @request PATCH:/api/v1/notifications/mark-all-read
   * @secure
   */
  export namespace NotificationControllerMarkAllAsRead {
    export type RequestParams = {};
    export type RequestQuery = {
      /** User ID */
      userId: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags notifications
   * @name NotificationControllerFindOne
   * @summary Get a notification by ID
   * @request GET:/api/v1/notifications/{id}
   * @secure
   */
  export namespace NotificationControllerFindOne {
    export type RequestParams = {
      /** Notification ID (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Notification;
  }

  /**
   * No description
   * @tags notifications
   * @name NotificationControllerUpdate
   * @summary Update a notification
   * @request PUT:/api/v1/notifications/{id}
   * @secure
   */
  export namespace NotificationControllerUpdate {
    export type RequestParams = {
      /** Notification ID (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateNotificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Notification;
  }

  /**
   * No description
   * @tags notifications
   * @name NotificationControllerRemove
   * @summary Delete a notification
   * @request DELETE:/api/v1/notifications/{id}
   * @secure
   */
  export namespace NotificationControllerRemove {
    export type RequestParams = {
      /** Notification ID (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags notifications
   * @name NotificationControllerMarkAsRead
   * @summary Mark a notification as read
   * @request PATCH:/api/v1/notifications/{id}/read
   * @secure
   */
  export namespace NotificationControllerMarkAsRead {
    export type RequestParams = {
      /** Notification ID (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Notification;
  }

  /**
   * @description Two-way sync between client IndexedDB and server database. Supports all entities dynamically with chunking for large change sets.
   * @tags sync
   * @name SyncRvControllerSync
   * @summary Dexie-Syncable Protocol Endpoint
   * @request POST:/api/v1/sync
   * @secure
   */
  export namespace SyncRvControllerSync {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SyncRequestDto;
    export type RequestHeaders = {
      "x-client-id": string;
      /** Optional client identifier for tracking sync state */
      "X-Client-Id"?: string;
    };
    export type ResponseBody = SyncResponseDto;
  }

  /**
   * @description Fetch updated records for multiple tables based on rowversion. Returns all records where ActiveInd = 1 and rv > provided rv for each table.
   * @tags sync
   * @name SyncRvControllerSyncRv
   * @summary Rowversion-based sync for multiple tables
   * @request POST:/api/v1/sync/rv
   * @secure
   */
  export namespace SyncRvControllerSyncRv {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SyncRvRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = SyncRvResponseDto;
  }

  /**
   * @description Remove sync change log entries older than specified days (default: 90 days). This helps maintain database performance.
   * @tags sync
   * @name SyncRvControllerCleanup
   * @summary Cleanup old sync change logs
   * @request POST:/api/v1/sync/cleanup
   * @secure
   */
  export namespace SyncRvControllerCleanup {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Number of days of change history to retain
       * @example 90
       */
      daysToKeep?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = {
      /** @example 15000 */
      deletedRows?: number;
      /** @example 90 */
      daysKept?: number;
      /** @example "Cleaned up 15000 old change log entries" */
      message?: string;
    };
  }

  /**
   * @description Check sync table sizes, retention, and system status. Use for monitoring and alerts.
   * @tags sync
   * @name SyncRvControllerHealth
   * @summary Sync system health check
   * @request GET:/api/v1/sync/health
   * @secure
   */
  export namespace SyncRvControllerHealth {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = {
      /** @example "healthy" */
      status?: SyncRvControllerHealthStatusEnum;
      /** @example 1500000 */
      changeLogRows?: number;
      /** @example "2026-01-05T00:00:00Z" */
      oldestChange?: string;
      /** @example "2026-02-04T08:00:00Z" */
      newestChange?: string;
      /** @example 30 */
      retentionDays?: number;
      /** @example 25 */
      clientStates?: number;
      /** @example 156 */
      registeredEntities?: number;
      warnings?: string[];
      /** @example "2026-02-04T08:55:00Z" */
      timestamp?: string;
    };
  }

  /**
   * @description Retrieve sync state for a specific client including last sync revision and pending changes.
   * @tags sync
   * @name SyncRvControllerGetStatus
   * @summary Get client sync status
   * @request GET:/api/v1/sync/status
   * @secure
   */
  export namespace SyncRvControllerGetStatus {
    export type RequestParams = {};
    export type RequestQuery = {
      /** Client identifier (defaults to current user) */
      clientId?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = {
      /** @example "client-123" */
      clientId?: string;
      tables?: {
        /** @example "Collar" */
        tableName?: string;
        /** @example "12345" */
        lastSyncRevision?: string;
        /** @example "2026-02-04T08:00:00Z" */
        lastSyncTimestamp?: string;
        /** @example 5 */
        pendingChanges?: number;
      }[];
      /** @example "2026-02-04T09:00:00Z" */
      timestamp?: string;
    };
  }

  /**
   * No description
   * @tags altCode
   * @name AltCodeControllerCreate
   * @summary Create a new altCode
   * @request POST:/api/v1/alt-code
   * @secure
   */
  export namespace AltCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAltCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = AltCode;
  }

  /**
   * No description
   * @tags altCode
   * @name AltCodeControllerFindAll
   * @summary Get all altCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/alt-code
   * @secure
   */
  export namespace AltCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AltCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AltCode[];
    };
  }

  /**
   * No description
   * @tags altCode
   * @name AltCodeControllerFindOne
   * @summary Get a altCode by id
   * @request GET:/api/v1/alt-code/{id}
   * @secure
   */
  export namespace AltCodeControllerFindOne {
    export type RequestParams = {
      /** AltCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AltCode;
  }

  /**
   * No description
   * @tags altCode
   * @name AltCodeControllerUpdate
   * @summary Update a altCode
   * @request PUT:/api/v1/alt-code/{id}
   * @secure
   */
  export namespace AltCodeControllerUpdate {
    export type RequestParams = {
      /** AltCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAltCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = AltCode;
  }

  /**
   * No description
   * @tags altCode
   * @name AltCodeControllerRemove
   * @summary Delete a altCode
   * @request DELETE:/api/v1/alt-code/{id}
   * @secure
   */
  export namespace AltCodeControllerRemove {
    export type RequestParams = {
      /** AltCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags altInt
   * @name AltIntControllerCreate
   * @summary Create a new altInt
   * @request POST:/api/v1/alt-int
   * @secure
   */
  export namespace AltIntControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAltIntDto;
    export type RequestHeaders = {};
    export type ResponseBody = AltInt;
  }

  /**
   * No description
   * @tags altInt
   * @name AltIntControllerFindAll
   * @summary Get all altInts with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/alt-int
   * @secure
   */
  export namespace AltIntControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AltIntControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AltInt[];
    };
  }

  /**
   * No description
   * @tags altInt
   * @name AltIntControllerFindOne
   * @summary Get a altInt by id
   * @request GET:/api/v1/alt-int/{id}
   * @secure
   */
  export namespace AltIntControllerFindOne {
    export type RequestParams = {
      /** AltIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AltInt;
  }

  /**
   * No description
   * @tags altInt
   * @name AltIntControllerUpdate
   * @summary Update a altInt
   * @request PUT:/api/v1/alt-int/{id}
   * @secure
   */
  export namespace AltIntControllerUpdate {
    export type RequestParams = {
      /** AltIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAltIntDto;
    export type RequestHeaders = {};
    export type ResponseBody = AltInt;
  }

  /**
   * No description
   * @tags altInt
   * @name AltIntControllerRemove
   * @summary Delete a altInt
   * @request DELETE:/api/v1/alt-int/{id}
   * @secure
   */
  export namespace AltIntControllerRemove {
    export type RequestParams = {
      /** AltIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags altStyle
   * @name AltStyleControllerCreate
   * @summary Create a new altStyle
   * @request POST:/api/v1/alt-style
   * @secure
   */
  export namespace AltStyleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAltStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = AltStyle;
  }

  /**
   * No description
   * @tags altStyle
   * @name AltStyleControllerFindAll
   * @summary Get all altStyles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/alt-style
   * @secure
   */
  export namespace AltStyleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AltStyleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AltStyle[];
    };
  }

  /**
   * No description
   * @tags altStyle
   * @name AltStyleControllerFindOne
   * @summary Get a altStyle by id
   * @request GET:/api/v1/alt-style/{id}
   * @secure
   */
  export namespace AltStyleControllerFindOne {
    export type RequestParams = {
      /** AltStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AltStyle;
  }

  /**
   * No description
   * @tags altStyle
   * @name AltStyleControllerUpdate
   * @summary Update a altStyle
   * @request PUT:/api/v1/alt-style/{id}
   * @secure
   */
  export namespace AltStyleControllerUpdate {
    export type RequestParams = {
      /** AltStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAltStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = AltStyle;
  }

  /**
   * No description
   * @tags altStyle
   * @name AltStyleControllerRemove
   * @summary Delete a altStyle
   * @request DELETE:/api/v1/alt-style/{id}
   * @secure
   */
  export namespace AltStyleControllerRemove {
    export type RequestParams = {
      /** AltStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags approvalStatus
   * @name ApprovalStatusControllerCreate
   * @summary Create a new approvalStatus
   * @request POST:/api/v1/approval-status
   * @secure
   */
  export namespace ApprovalStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateApprovalStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = ApprovalStatus;
  }

  /**
   * No description
   * @tags approvalStatus
   * @name ApprovalStatusControllerFindAll
   * @summary Get all approvalStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/approval-status
   * @secure
   */
  export namespace ApprovalStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ApprovalStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ApprovalStatus[];
    };
  }

  /**
   * No description
   * @tags approvalStatus
   * @name ApprovalStatusControllerFindOne
   * @summary Get a approvalStatus by id
   * @request GET:/api/v1/approval-status/{id}
   * @secure
   */
  export namespace ApprovalStatusControllerFindOne {
    export type RequestParams = {
      /** ApprovalStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ApprovalStatus;
  }

  /**
   * No description
   * @tags approvalStatus
   * @name ApprovalStatusControllerUpdate
   * @summary Update a approvalStatus
   * @request PUT:/api/v1/approval-status/{id}
   * @secure
   */
  export namespace ApprovalStatusControllerUpdate {
    export type RequestParams = {
      /** ApprovalStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateApprovalStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = ApprovalStatus;
  }

  /**
   * No description
   * @tags approvalStatus
   * @name ApprovalStatusControllerRemove
   * @summary Delete a approvalStatus
   * @request DELETE:/api/v1/approval-status/{id}
   * @secure
   */
  export namespace ApprovalStatusControllerRemove {
    export type RequestParams = {
      /** ApprovalStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayClassification
   * @name AssayClassificationControllerCreate
   * @summary Create a new assayClassification
   * @request POST:/api/v1/assay-classification
   * @secure
   */
  export namespace AssayClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayClassification;
  }

  /**
   * No description
   * @tags assayClassification
   * @name AssayClassificationControllerFindAll
   * @summary Get all assayClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-classification
   * @secure
   */
  export namespace AssayClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayClassification[];
    };
  }

  /**
   * No description
   * @tags assayClassification
   * @name AssayClassificationControllerFindOne
   * @summary Get a assayClassification by id
   * @request GET:/api/v1/assay-classification/{id}
   * @secure
   */
  export namespace AssayClassificationControllerFindOne {
    export type RequestParams = {
      /** AssayClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayClassification;
  }

  /**
   * No description
   * @tags assayClassification
   * @name AssayClassificationControllerUpdate
   * @summary Update a assayClassification
   * @request PUT:/api/v1/assay-classification/{id}
   * @secure
   */
  export namespace AssayClassificationControllerUpdate {
    export type RequestParams = {
      /** AssayClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayClassification;
  }

  /**
   * No description
   * @tags assayClassification
   * @name AssayClassificationControllerRemove
   * @summary Delete a assayClassification
   * @request DELETE:/api/v1/assay-classification/{id}
   * @secure
   */
  export namespace AssayClassificationControllerRemove {
    export type RequestParams = {
      /** AssayClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayDispatchGroup
   * @name AssayDispatchGroupControllerCreate
   * @summary Create a new assayDispatchGroup
   * @request POST:/api/v1/assay-dispatch-group
   * @secure
   */
  export namespace AssayDispatchGroupControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayDispatchGroupDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayDispatchGroup;
  }

  /**
   * No description
   * @tags assayDispatchGroup
   * @name AssayDispatchGroupControllerFindAll
   * @summary Get all assayDispatchGroups with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-dispatch-group
   * @secure
   */
  export namespace AssayDispatchGroupControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayDispatchGroupControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayDispatchGroup[];
    };
  }

  /**
   * No description
   * @tags assayDispatchGroup
   * @name AssayDispatchGroupControllerFindOne
   * @summary Get a assayDispatchGroup by id
   * @request GET:/api/v1/assay-dispatch-group/{id}
   * @secure
   */
  export namespace AssayDispatchGroupControllerFindOne {
    export type RequestParams = {
      /** AssayDispatchGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayDispatchGroup;
  }

  /**
   * No description
   * @tags assayDispatchGroup
   * @name AssayDispatchGroupControllerUpdate
   * @summary Update a assayDispatchGroup
   * @request PUT:/api/v1/assay-dispatch-group/{id}
   * @secure
   */
  export namespace AssayDispatchGroupControllerUpdate {
    export type RequestParams = {
      /** AssayDispatchGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayDispatchGroupDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayDispatchGroup;
  }

  /**
   * No description
   * @tags assayDispatchGroup
   * @name AssayDispatchGroupControllerRemove
   * @summary Delete a assayDispatchGroup
   * @request DELETE:/api/v1/assay-dispatch-group/{id}
   * @secure
   */
  export namespace AssayDispatchGroupControllerRemove {
    export type RequestParams = {
      /** AssayDispatchGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags autoAssayActionTypes
   * @name AutoAssayActionTypesControllerCreate
   * @summary Create a new autoAssayActionTypes
   * @request POST:/api/v1/auto-assay-action-types
   * @secure
   */
  export namespace AutoAssayActionTypesControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAutoAssayActionTypesDto;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayActionTypes;
  }

  /**
   * No description
   * @tags autoAssayActionTypes
   * @name AutoAssayActionTypesControllerFindAll
   * @summary Get all autoAssayActionTypess with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/auto-assay-action-types
   * @secure
   */
  export namespace AutoAssayActionTypesControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AutoAssayActionTypesControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AutoAssayActionTypes[];
    };
  }

  /**
   * No description
   * @tags autoAssayActionTypes
   * @name AutoAssayActionTypesControllerFindOne
   * @summary Get a autoAssayActionTypes by id
   * @request GET:/api/v1/auto-assay-action-types/{id}
   * @secure
   */
  export namespace AutoAssayActionTypesControllerFindOne {
    export type RequestParams = {
      /** AutoAssayActionTypesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayActionTypes;
  }

  /**
   * No description
   * @tags autoAssayActionTypes
   * @name AutoAssayActionTypesControllerUpdate
   * @summary Update a autoAssayActionTypes
   * @request PUT:/api/v1/auto-assay-action-types/{id}
   * @secure
   */
  export namespace AutoAssayActionTypesControllerUpdate {
    export type RequestParams = {
      /** AutoAssayActionTypesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAutoAssayActionTypesDto;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayActionTypes;
  }

  /**
   * No description
   * @tags autoAssayActionTypes
   * @name AutoAssayActionTypesControllerRemove
   * @summary Delete a autoAssayActionTypes
   * @request DELETE:/api/v1/auto-assay-action-types/{id}
   * @secure
   */
  export namespace AutoAssayActionTypesControllerRemove {
    export type RequestParams = {
      /** AutoAssayActionTypesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags autoAssayImportRuleTypes
   * @name AutoAssayImportRuleTypesControllerCreate
   * @summary Create a new autoAssayImportRuleTypes
   * @request POST:/api/v1/auto-assay-import-rule-types
   * @secure
   */
  export namespace AutoAssayImportRuleTypesControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAutoAssayImportRuleTypesDto;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayImportRuleTypes;
  }

  /**
   * No description
   * @tags autoAssayImportRuleTypes
   * @name AutoAssayImportRuleTypesControllerFindAll
   * @summary Get all autoAssayImportRuleTypess with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/auto-assay-import-rule-types
   * @secure
   */
  export namespace AutoAssayImportRuleTypesControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AutoAssayImportRuleTypesControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AutoAssayImportRuleTypes[];
    };
  }

  /**
   * No description
   * @tags autoAssayImportRuleTypes
   * @name AutoAssayImportRuleTypesControllerFindOne
   * @summary Get a autoAssayImportRuleTypes by id
   * @request GET:/api/v1/auto-assay-import-rule-types/{id}
   * @secure
   */
  export namespace AutoAssayImportRuleTypesControllerFindOne {
    export type RequestParams = {
      /** AutoAssayImportRuleTypesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayImportRuleTypes;
  }

  /**
   * No description
   * @tags autoAssayImportRuleTypes
   * @name AutoAssayImportRuleTypesControllerUpdate
   * @summary Update a autoAssayImportRuleTypes
   * @request PUT:/api/v1/auto-assay-import-rule-types/{id}
   * @secure
   */
  export namespace AutoAssayImportRuleTypesControllerUpdate {
    export type RequestParams = {
      /** AutoAssayImportRuleTypesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAutoAssayImportRuleTypesDto;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayImportRuleTypes;
  }

  /**
   * No description
   * @tags autoAssayImportRuleTypes
   * @name AutoAssayImportRuleTypesControllerRemove
   * @summary Delete a autoAssayImportRuleTypes
   * @request DELETE:/api/v1/auto-assay-import-rule-types/{id}
   * @secure
   */
  export namespace AutoAssayImportRuleTypesControllerRemove {
    export type RequestParams = {
      /** AutoAssayImportRuleTypesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags autoAssayQaqcType
   * @name AutoAssayQaqcTypeControllerCreate
   * @summary Create a new autoAssayQaqcType
   * @request POST:/api/v1/auto-assay-qaqc-type
   * @secure
   */
  export namespace AutoAssayQaqcTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAutoAssayQaqcTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayQaqcType;
  }

  /**
   * No description
   * @tags autoAssayQaqcType
   * @name AutoAssayQaqcTypeControllerFindAll
   * @summary Get all autoAssayQaqcTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/auto-assay-qaqc-type
   * @secure
   */
  export namespace AutoAssayQaqcTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AutoAssayQaqcTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AutoAssayQaqcType[];
    };
  }

  /**
   * No description
   * @tags autoAssayQaqcType
   * @name AutoAssayQaqcTypeControllerFindOne
   * @summary Get a autoAssayQaqcType by id
   * @request GET:/api/v1/auto-assay-qaqc-type/{id}
   * @secure
   */
  export namespace AutoAssayQaqcTypeControllerFindOne {
    export type RequestParams = {
      /** AutoAssayQaqcTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayQaqcType;
  }

  /**
   * No description
   * @tags autoAssayQaqcType
   * @name AutoAssayQaqcTypeControllerUpdate
   * @summary Update a autoAssayQaqcType
   * @request PUT:/api/v1/auto-assay-qaqc-type/{id}
   * @secure
   */
  export namespace AutoAssayQaqcTypeControllerUpdate {
    export type RequestParams = {
      /** AutoAssayQaqcTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAutoAssayQaqcTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = AutoAssayQaqcType;
  }

  /**
   * No description
   * @tags autoAssayQaqcType
   * @name AutoAssayQaqcTypeControllerRemove
   * @summary Delete a autoAssayQaqcType
   * @request DELETE:/api/v1/auto-assay-qaqc-type/{id}
   * @secure
   */
  export namespace AutoAssayQaqcTypeControllerRemove {
    export type RequestParams = {
      /** AutoAssayQaqcTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags backfill
   * @name BackfillControllerCreate
   * @summary Create a new backfill
   * @request POST:/api/v1/backfill
   * @secure
   */
  export namespace BackfillControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateBackfillDto;
    export type RequestHeaders = {};
    export type ResponseBody = Backfill;
  }

  /**
   * No description
   * @tags backfill
   * @name BackfillControllerFindAll
   * @summary Get all backfills with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/backfill
   * @secure
   */
  export namespace BackfillControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: BackfillControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Backfill[];
    };
  }

  /**
   * No description
   * @tags backfill
   * @name BackfillControllerFindOne
   * @summary Get a backfill by id
   * @request GET:/api/v1/backfill/{id}
   * @secure
   */
  export namespace BackfillControllerFindOne {
    export type RequestParams = {
      /** BackfillId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Backfill;
  }

  /**
   * No description
   * @tags backfill
   * @name BackfillControllerUpdate
   * @summary Update a backfill
   * @request PUT:/api/v1/backfill/{id}
   * @secure
   */
  export namespace BackfillControllerUpdate {
    export type RequestParams = {
      /** BackfillId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBackfillDto;
    export type RequestHeaders = {};
    export type ResponseBody = Backfill;
  }

  /**
   * No description
   * @tags backfill
   * @name BackfillControllerRemove
   * @summary Delete a backfill
   * @request DELETE:/api/v1/backfill/{id}
   * @secure
   */
  export namespace BackfillControllerRemove {
    export type RequestParams = {
      /** BackfillId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags bitType
   * @name BitTypeControllerCreate
   * @summary Create a new bitType
   * @request POST:/api/v1/bit-type
   * @secure
   */
  export namespace BitTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateBitTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = BitType;
  }

  /**
   * No description
   * @tags bitType
   * @name BitTypeControllerFindAll
   * @summary Get all bitTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/bit-type
   * @secure
   */
  export namespace BitTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: BitTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: BitType[];
    };
  }

  /**
   * No description
   * @tags bitType
   * @name BitTypeControllerFindOne
   * @summary Get a bitType by id
   * @request GET:/api/v1/bit-type/{id}
   * @secure
   */
  export namespace BitTypeControllerFindOne {
    export type RequestParams = {
      /** BitTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BitType;
  }

  /**
   * No description
   * @tags bitType
   * @name BitTypeControllerUpdate
   * @summary Update a bitType
   * @request PUT:/api/v1/bit-type/{id}
   * @secure
   */
  export namespace BitTypeControllerUpdate {
    export type RequestParams = {
      /** BitTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBitTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = BitType;
  }

  /**
   * No description
   * @tags bitType
   * @name BitTypeControllerRemove
   * @summary Delete a bitType
   * @request DELETE:/api/v1/bit-type/{id}
   * @secure
   */
  export namespace BitTypeControllerRemove {
    export type RequestParams = {
      /** BitTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags casing
   * @name CasingControllerCreate
   * @summary Create a new casing
   * @request POST:/api/v1/casing
   * @secure
   */
  export namespace CasingControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCasingDto;
    export type RequestHeaders = {};
    export type ResponseBody = Casing;
  }

  /**
   * No description
   * @tags casing
   * @name CasingControllerFindAll
   * @summary Get all casings with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/casing
   * @secure
   */
  export namespace CasingControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CasingControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Casing[];
    };
  }

  /**
   * No description
   * @tags casing
   * @name CasingControllerFindOne
   * @summary Get a casing by id
   * @request GET:/api/v1/casing/{id}
   * @secure
   */
  export namespace CasingControllerFindOne {
    export type RequestParams = {
      /** CasingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Casing;
  }

  /**
   * No description
   * @tags casing
   * @name CasingControllerUpdate
   * @summary Update a casing
   * @request PUT:/api/v1/casing/{id}
   * @secure
   */
  export namespace CasingControllerUpdate {
    export type RequestParams = {
      /** CasingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCasingDto;
    export type RequestHeaders = {};
    export type ResponseBody = Casing;
  }

  /**
   * No description
   * @tags casing
   * @name CasingControllerRemove
   * @summary Delete a casing
   * @request DELETE:/api/v1/casing/{id}
   * @secure
   */
  export namespace CasingControllerRemove {
    export type RequestParams = {
      /** CasingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags casingClass
   * @name CasingClassControllerCreate
   * @summary Create a new casingClass
   * @request POST:/api/v1/casing-class
   * @secure
   */
  export namespace CasingClassControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCasingClassDto;
    export type RequestHeaders = {};
    export type ResponseBody = CasingClass;
  }

  /**
   * No description
   * @tags casingClass
   * @name CasingClassControllerFindAll
   * @summary Get all casingClasss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/casing-class
   * @secure
   */
  export namespace CasingClassControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CasingClassControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CasingClass[];
    };
  }

  /**
   * No description
   * @tags casingClass
   * @name CasingClassControllerFindOne
   * @summary Get a casingClass by id
   * @request GET:/api/v1/casing-class/{id}
   * @secure
   */
  export namespace CasingClassControllerFindOne {
    export type RequestParams = {
      /** CasingClassId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CasingClass;
  }

  /**
   * No description
   * @tags casingClass
   * @name CasingClassControllerUpdate
   * @summary Update a casingClass
   * @request PUT:/api/v1/casing-class/{id}
   * @secure
   */
  export namespace CasingClassControllerUpdate {
    export type RequestParams = {
      /** CasingClassId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCasingClassDto;
    export type RequestHeaders = {};
    export type ResponseBody = CasingClass;
  }

  /**
   * No description
   * @tags casingClass
   * @name CasingClassControllerRemove
   * @summary Delete a casingClass
   * @request DELETE:/api/v1/casing-class/{id}
   * @secure
   */
  export namespace CasingClassControllerRemove {
    export type RequestParams = {
      /** CasingClassId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags casingSize
   * @name CasingSizeControllerCreate
   * @summary Create a new casingSize
   * @request POST:/api/v1/casing-size
   * @secure
   */
  export namespace CasingSizeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCasingSizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CasingSize;
  }

  /**
   * No description
   * @tags casingSize
   * @name CasingSizeControllerFindAll
   * @summary Get all casingSizes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/casing-size
   * @secure
   */
  export namespace CasingSizeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CasingSizeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CasingSize[];
    };
  }

  /**
   * No description
   * @tags casingSize
   * @name CasingSizeControllerFindOne
   * @summary Get a casingSize by id
   * @request GET:/api/v1/casing-size/{id}
   * @secure
   */
  export namespace CasingSizeControllerFindOne {
    export type RequestParams = {
      /** CasingSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CasingSize;
  }

  /**
   * No description
   * @tags casingSize
   * @name CasingSizeControllerUpdate
   * @summary Update a casingSize
   * @request PUT:/api/v1/casing-size/{id}
   * @secure
   */
  export namespace CasingSizeControllerUpdate {
    export type RequestParams = {
      /** CasingSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCasingSizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CasingSize;
  }

  /**
   * No description
   * @tags casingSize
   * @name CasingSizeControllerRemove
   * @summary Delete a casingSize
   * @request DELETE:/api/v1/casing-size/{id}
   * @secure
   */
  export namespace CasingSizeControllerRemove {
    export type RequestParams = {
      /** CasingSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags clastComp
   * @name ClastCompControllerCreate
   * @summary Create a new clastComp
   * @request POST:/api/v1/clast-comp
   * @secure
   */
  export namespace ClastCompControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateClastCompDto;
    export type RequestHeaders = {};
    export type ResponseBody = ClastComp;
  }

  /**
   * No description
   * @tags clastComp
   * @name ClastCompControllerFindAll
   * @summary Get all clastComps with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/clast-comp
   * @secure
   */
  export namespace ClastCompControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ClastCompControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ClastComp[];
    };
  }

  /**
   * No description
   * @tags clastComp
   * @name ClastCompControllerFindOne
   * @summary Get a clastComp by id
   * @request GET:/api/v1/clast-comp/{id}
   * @secure
   */
  export namespace ClastCompControllerFindOne {
    export type RequestParams = {
      /** ClastCompId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ClastComp;
  }

  /**
   * No description
   * @tags clastComp
   * @name ClastCompControllerUpdate
   * @summary Update a clastComp
   * @request PUT:/api/v1/clast-comp/{id}
   * @secure
   */
  export namespace ClastCompControllerUpdate {
    export type RequestParams = {
      /** ClastCompId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateClastCompDto;
    export type RequestHeaders = {};
    export type ResponseBody = ClastComp;
  }

  /**
   * No description
   * @tags clastComp
   * @name ClastCompControllerRemove
   * @summary Delete a clastComp
   * @request DELETE:/api/v1/clast-comp/{id}
   * @secure
   */
  export namespace ClastCompControllerRemove {
    export type RequestParams = {
      /** ClastCompId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags clastDistribution
   * @name ClastDistributionControllerCreate
   * @summary Create a new clastDistribution
   * @request POST:/api/v1/clast-distribution
   * @secure
   */
  export namespace ClastDistributionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateClastDistributionDto;
    export type RequestHeaders = {};
    export type ResponseBody = ClastDistribution;
  }

  /**
   * No description
   * @tags clastDistribution
   * @name ClastDistributionControllerFindAll
   * @summary Get all clastDistributions with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/clast-distribution
   * @secure
   */
  export namespace ClastDistributionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ClastDistributionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ClastDistribution[];
    };
  }

  /**
   * No description
   * @tags clastDistribution
   * @name ClastDistributionControllerFindOne
   * @summary Get a clastDistribution by id
   * @request GET:/api/v1/clast-distribution/{id}
   * @secure
   */
  export namespace ClastDistributionControllerFindOne {
    export type RequestParams = {
      /** ClastDistributionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ClastDistribution;
  }

  /**
   * No description
   * @tags clastDistribution
   * @name ClastDistributionControllerUpdate
   * @summary Update a clastDistribution
   * @request PUT:/api/v1/clast-distribution/{id}
   * @secure
   */
  export namespace ClastDistributionControllerUpdate {
    export type RequestParams = {
      /** ClastDistributionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateClastDistributionDto;
    export type RequestHeaders = {};
    export type ResponseBody = ClastDistribution;
  }

  /**
   * No description
   * @tags clastDistribution
   * @name ClastDistributionControllerRemove
   * @summary Delete a clastDistribution
   * @request DELETE:/api/v1/clast-distribution/{id}
   * @secure
   */
  export namespace ClastDistributionControllerRemove {
    export type RequestParams = {
      /** ClastDistributionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags codingSystem
   * @name CodingSystemControllerCreate
   * @summary Create a new codingSystem
   * @request POST:/api/v1/coding-system
   * @secure
   */
  export namespace CodingSystemControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCodingSystemDto;
    export type RequestHeaders = {};
    export type ResponseBody = CodingSystem;
  }

  /**
   * No description
   * @tags codingSystem
   * @name CodingSystemControllerFindAll
   * @summary Get all codingSystems with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/coding-system
   * @secure
   */
  export namespace CodingSystemControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CodingSystemControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CodingSystem[];
    };
  }

  /**
   * No description
   * @tags codingSystem
   * @name CodingSystemControllerFindOne
   * @summary Get a codingSystem by id
   * @request GET:/api/v1/coding-system/{id}
   * @secure
   */
  export namespace CodingSystemControllerFindOne {
    export type RequestParams = {
      /** CodingSystemId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CodingSystem;
  }

  /**
   * No description
   * @tags codingSystem
   * @name CodingSystemControllerUpdate
   * @summary Update a codingSystem
   * @request PUT:/api/v1/coding-system/{id}
   * @secure
   */
  export namespace CodingSystemControllerUpdate {
    export type RequestParams = {
      /** CodingSystemId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCodingSystemDto;
    export type RequestHeaders = {};
    export type ResponseBody = CodingSystem;
  }

  /**
   * No description
   * @tags codingSystem
   * @name CodingSystemControllerRemove
   * @summary Delete a codingSystem
   * @request DELETE:/api/v1/coding-system/{id}
   * @secure
   */
  export namespace CodingSystemControllerRemove {
    export type RequestParams = {
      /** CodingSystemId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags collarType
   * @name CollarTypeControllerCreate
   * @summary Create a new collarType
   * @request POST:/api/v1/collar-type
   * @secure
   */
  export namespace CollarTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCollarTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CollarType;
  }

  /**
   * No description
   * @tags collarType
   * @name CollarTypeControllerFindAll
   * @summary Get all collarTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/collar-type
   * @secure
   */
  export namespace CollarTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CollarTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CollarType[];
    };
  }

  /**
   * No description
   * @tags collarType
   * @name CollarTypeControllerFindOne
   * @summary Get a collarType by id
   * @request GET:/api/v1/collar-type/{id}
   * @secure
   */
  export namespace CollarTypeControllerFindOne {
    export type RequestParams = {
      /** CollarTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CollarType;
  }

  /**
   * No description
   * @tags collarType
   * @name CollarTypeControllerUpdate
   * @summary Update a collarType
   * @request PUT:/api/v1/collar-type/{id}
   * @secure
   */
  export namespace CollarTypeControllerUpdate {
    export type RequestParams = {
      /** CollarTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCollarTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CollarType;
  }

  /**
   * No description
   * @tags collarType
   * @name CollarTypeControllerRemove
   * @summary Delete a collarType
   * @request DELETE:/api/v1/collar-type/{id}
   * @secure
   */
  export namespace CollarTypeControllerRemove {
    export type RequestParams = {
      /** CollarTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags colourCode
   * @name ColourCodeControllerCreate
   * @summary Create a new colourCode
   * @request POST:/api/v1/colour-code
   * @secure
   */
  export namespace ColourCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateColourCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ColourCode;
  }

  /**
   * No description
   * @tags colourCode
   * @name ColourCodeControllerFindAll
   * @summary Get all colourCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/colour-code
   * @secure
   */
  export namespace ColourCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ColourCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ColourCode[];
    };
  }

  /**
   * No description
   * @tags colourCode
   * @name ColourCodeControllerFindOne
   * @summary Get a colourCode by id
   * @request GET:/api/v1/colour-code/{id}
   * @secure
   */
  export namespace ColourCodeControllerFindOne {
    export type RequestParams = {
      /** ColourCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ColourCode;
  }

  /**
   * No description
   * @tags colourCode
   * @name ColourCodeControllerUpdate
   * @summary Update a colourCode
   * @request PUT:/api/v1/colour-code/{id}
   * @secure
   */
  export namespace ColourCodeControllerUpdate {
    export type RequestParams = {
      /** ColourCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateColourCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ColourCode;
  }

  /**
   * No description
   * @tags colourCode
   * @name ColourCodeControllerRemove
   * @summary Delete a colourCode
   * @request DELETE:/api/v1/colour-code/{id}
   * @secure
   */
  export namespace ColourCodeControllerRemove {
    export type RequestParams = {
      /** ColourCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags colourTone
   * @name ColourToneControllerCreate
   * @summary Create a new colourTone
   * @request POST:/api/v1/colour-tone
   * @secure
   */
  export namespace ColourToneControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateColourToneDto;
    export type RequestHeaders = {};
    export type ResponseBody = ColourTone;
  }

  /**
   * No description
   * @tags colourTone
   * @name ColourToneControllerFindAll
   * @summary Get all colourTones with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/colour-tone
   * @secure
   */
  export namespace ColourToneControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ColourToneControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ColourTone[];
    };
  }

  /**
   * No description
   * @tags colourTone
   * @name ColourToneControllerFindOne
   * @summary Get a colourTone by id
   * @request GET:/api/v1/colour-tone/{id}
   * @secure
   */
  export namespace ColourToneControllerFindOne {
    export type RequestParams = {
      /** ColourToneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ColourTone;
  }

  /**
   * No description
   * @tags colourTone
   * @name ColourToneControllerUpdate
   * @summary Update a colourTone
   * @request PUT:/api/v1/colour-tone/{id}
   * @secure
   */
  export namespace ColourToneControllerUpdate {
    export type RequestParams = {
      /** ColourToneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateColourToneDto;
    export type RequestHeaders = {};
    export type ResponseBody = ColourTone;
  }

  /**
   * No description
   * @tags colourTone
   * @name ColourToneControllerRemove
   * @summary Delete a colourTone
   * @request DELETE:/api/v1/colour-tone/{id}
   * @secure
   */
  export namespace ColourToneControllerRemove {
    export type RequestParams = {
      /** ColourToneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags company
   * @name CompanyControllerCreate
   * @summary Create a new company
   * @request POST:/api/v1/company
   * @secure
   */
  export namespace CompanyControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCompanyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Company;
  }

  /**
   * No description
   * @tags company
   * @name CompanyControllerFindAll
   * @summary Get all companys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/company
   * @secure
   */
  export namespace CompanyControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CompanyControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Company[];
    };
  }

  /**
   * No description
   * @tags company
   * @name CompanyControllerFindOne
   * @summary Get a company by id
   * @request GET:/api/v1/company/{id}
   * @secure
   */
  export namespace CompanyControllerFindOne {
    export type RequestParams = {
      /** CompanyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Company;
  }

  /**
   * No description
   * @tags company
   * @name CompanyControllerUpdate
   * @summary Update a company
   * @request PUT:/api/v1/company/{id}
   * @secure
   */
  export namespace CompanyControllerUpdate {
    export type RequestParams = {
      /** CompanyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCompanyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Company;
  }

  /**
   * No description
   * @tags company
   * @name CompanyControllerRemove
   * @summary Delete a company
   * @request DELETE:/api/v1/company/{id}
   * @secure
   */
  export namespace CompanyControllerRemove {
    export type RequestParams = {
      /** CompanyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags companyType
   * @name CompanyTypeControllerCreate
   * @summary Create a new companyType
   * @request POST:/api/v1/company-type
   * @secure
   */
  export namespace CompanyTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCompanyTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CompanyType;
  }

  /**
   * No description
   * @tags companyType
   * @name CompanyTypeControllerFindAll
   * @summary Get all companyTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/company-type
   * @secure
   */
  export namespace CompanyTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CompanyTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CompanyType[];
    };
  }

  /**
   * No description
   * @tags companyType
   * @name CompanyTypeControllerFindOne
   * @summary Get a companyType by id
   * @request GET:/api/v1/company-type/{id}
   * @secure
   */
  export namespace CompanyTypeControllerFindOne {
    export type RequestParams = {
      /** CompanyTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CompanyType;
  }

  /**
   * No description
   * @tags companyType
   * @name CompanyTypeControllerUpdate
   * @summary Update a companyType
   * @request PUT:/api/v1/company-type/{id}
   * @secure
   */
  export namespace CompanyTypeControllerUpdate {
    export type RequestParams = {
      /** CompanyTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCompanyTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CompanyType;
  }

  /**
   * No description
   * @tags companyType
   * @name CompanyTypeControllerRemove
   * @summary Delete a companyType
   * @request DELETE:/api/v1/company-type/{id}
   * @secure
   */
  export namespace CompanyTypeControllerRemove {
    export type RequestParams = {
      /** CompanyTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags compgrp
   * @name CompgrpControllerCreate
   * @summary Create a new compgrp
   * @request POST:/api/v1/compgrp
   * @secure
   */
  export namespace CompgrpControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCompgrpDto;
    export type RequestHeaders = {};
    export type ResponseBody = Compgrp;
  }

  /**
   * No description
   * @tags compgrp
   * @name CompgrpControllerFindAll
   * @summary Get all compgrps with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/compgrp
   * @secure
   */
  export namespace CompgrpControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CompgrpControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Compgrp[];
    };
  }

  /**
   * No description
   * @tags compgrp
   * @name CompgrpControllerFindOne
   * @summary Get a compgrp by id
   * @request GET:/api/v1/compgrp/{id}
   * @secure
   */
  export namespace CompgrpControllerFindOne {
    export type RequestParams = {
      /** CompgrpId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Compgrp;
  }

  /**
   * No description
   * @tags compgrp
   * @name CompgrpControllerUpdate
   * @summary Update a compgrp
   * @request PUT:/api/v1/compgrp/{id}
   * @secure
   */
  export namespace CompgrpControllerUpdate {
    export type RequestParams = {
      /** CompgrpId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCompgrpDto;
    export type RequestHeaders = {};
    export type ResponseBody = Compgrp;
  }

  /**
   * No description
   * @tags compgrp
   * @name CompgrpControllerRemove
   * @summary Delete a compgrp
   * @request DELETE:/api/v1/compgrp/{id}
   * @secure
   */
  export namespace CompgrpControllerRemove {
    export type RequestParams = {
      /** CompgrpId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags consignmentDepot
   * @name ConsignmentDepotControllerCreate
   * @summary Create a new consignmentDepot
   * @request POST:/api/v1/consignment-depot
   * @secure
   */
  export namespace ConsignmentDepotControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateConsignmentDepotDto;
    export type RequestHeaders = {};
    export type ResponseBody = ConsignmentDepot;
  }

  /**
   * No description
   * @tags consignmentDepot
   * @name ConsignmentDepotControllerFindAll
   * @summary Get all consignmentDepots with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/consignment-depot
   * @secure
   */
  export namespace ConsignmentDepotControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ConsignmentDepotControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ConsignmentDepot[];
    };
  }

  /**
   * No description
   * @tags consignmentDepot
   * @name ConsignmentDepotControllerFindOne
   * @summary Get a consignmentDepot by id
   * @request GET:/api/v1/consignment-depot/{id}
   * @secure
   */
  export namespace ConsignmentDepotControllerFindOne {
    export type RequestParams = {
      /** ConsignmentDepotId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ConsignmentDepot;
  }

  /**
   * No description
   * @tags consignmentDepot
   * @name ConsignmentDepotControllerUpdate
   * @summary Update a consignmentDepot
   * @request PUT:/api/v1/consignment-depot/{id}
   * @secure
   */
  export namespace ConsignmentDepotControllerUpdate {
    export type RequestParams = {
      /** ConsignmentDepotId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateConsignmentDepotDto;
    export type RequestHeaders = {};
    export type ResponseBody = ConsignmentDepot;
  }

  /**
   * No description
   * @tags consignmentDepot
   * @name ConsignmentDepotControllerRemove
   * @summary Delete a consignmentDepot
   * @request DELETE:/api/v1/consignment-depot/{id}
   * @secure
   */
  export namespace ConsignmentDepotControllerRemove {
    export type RequestParams = {
      /** ConsignmentDepotId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags contactRelation
   * @name ContactRelationControllerCreate
   * @summary Create a new contactRelation
   * @request POST:/api/v1/contact-relation
   * @secure
   */
  export namespace ContactRelationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateContactRelationDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContactRelation;
  }

  /**
   * No description
   * @tags contactRelation
   * @name ContactRelationControllerFindAll
   * @summary Get all contactRelations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/contact-relation
   * @secure
   */
  export namespace ContactRelationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ContactRelationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ContactRelation[];
    };
  }

  /**
   * No description
   * @tags contactRelation
   * @name ContactRelationControllerFindOne
   * @summary Get a contactRelation by id
   * @request GET:/api/v1/contact-relation/{id}
   * @secure
   */
  export namespace ContactRelationControllerFindOne {
    export type RequestParams = {
      /** ContactRelationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ContactRelation;
  }

  /**
   * No description
   * @tags contactRelation
   * @name ContactRelationControllerUpdate
   * @summary Update a contactRelation
   * @request PUT:/api/v1/contact-relation/{id}
   * @secure
   */
  export namespace ContactRelationControllerUpdate {
    export type RequestParams = {
      /** ContactRelationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateContactRelationDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContactRelation;
  }

  /**
   * No description
   * @tags contactRelation
   * @name ContactRelationControllerRemove
   * @summary Delete a contactRelation
   * @request DELETE:/api/v1/contact-relation/{id}
   * @secure
   */
  export namespace ContactRelationControllerRemove {
    export type RequestParams = {
      /** ContactRelationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags contamination
   * @name ContaminationControllerCreate
   * @summary Create a new contamination
   * @request POST:/api/v1/contamination
   * @secure
   */
  export namespace ContaminationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateContaminationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Contamination;
  }

  /**
   * No description
   * @tags contamination
   * @name ContaminationControllerFindAll
   * @summary Get all contaminations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/contamination
   * @secure
   */
  export namespace ContaminationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ContaminationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Contamination[];
    };
  }

  /**
   * No description
   * @tags contamination
   * @name ContaminationControllerFindOne
   * @summary Get a contamination by id
   * @request GET:/api/v1/contamination/{id}
   * @secure
   */
  export namespace ContaminationControllerFindOne {
    export type RequestParams = {
      /** ContaminationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Contamination;
  }

  /**
   * No description
   * @tags contamination
   * @name ContaminationControllerUpdate
   * @summary Update a contamination
   * @request PUT:/api/v1/contamination/{id}
   * @secure
   */
  export namespace ContaminationControllerUpdate {
    export type RequestParams = {
      /** ContaminationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateContaminationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Contamination;
  }

  /**
   * No description
   * @tags contamination
   * @name ContaminationControllerRemove
   * @summary Delete a contamination
   * @request DELETE:/api/v1/contamination/{id}
   * @secure
   */
  export namespace ContaminationControllerRemove {
    export type RequestParams = {
      /** ContaminationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags contractActivityLogStatus
   * @name ContractActivityLogStatusControllerCreate
   * @summary Create a new contractActivityLogStatus
   * @request POST:/api/v1/contract-activity-log-status
   * @secure
   */
  export namespace ContractActivityLogStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateContractActivityLogStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContractActivityLogStatus;
  }

  /**
   * No description
   * @tags contractActivityLogStatus
   * @name ContractActivityLogStatusControllerFindAll
   * @summary Get all contractActivityLogStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/contract-activity-log-status
   * @secure
   */
  export namespace ContractActivityLogStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ContractActivityLogStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ContractActivityLogStatus[];
    };
  }

  /**
   * No description
   * @tags contractActivityLogStatus
   * @name ContractActivityLogStatusControllerFindOne
   * @summary Get a contractActivityLogStatus by id
   * @request GET:/api/v1/contract-activity-log-status/{id}
   * @secure
   */
  export namespace ContractActivityLogStatusControllerFindOne {
    export type RequestParams = {
      /** ContractActivityLogStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ContractActivityLogStatus;
  }

  /**
   * No description
   * @tags contractActivityLogStatus
   * @name ContractActivityLogStatusControllerUpdate
   * @summary Update a contractActivityLogStatus
   * @request PUT:/api/v1/contract-activity-log-status/{id}
   * @secure
   */
  export namespace ContractActivityLogStatusControllerUpdate {
    export type RequestParams = {
      /** ContractActivityLogStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateContractActivityLogStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContractActivityLogStatus;
  }

  /**
   * No description
   * @tags contractActivityLogStatus
   * @name ContractActivityLogStatusControllerRemove
   * @summary Delete a contractActivityLogStatus
   * @request DELETE:/api/v1/contract-activity-log-status/{id}
   * @secure
   */
  export namespace ContractActivityLogStatusControllerRemove {
    export type RequestParams = {
      /** ContractActivityLogStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags contractItemClassification
   * @name ContractItemClassificationControllerCreate
   * @summary Create a new contractItemClassification
   * @request POST:/api/v1/contract-item-classification
   * @secure
   */
  export namespace ContractItemClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateContractItemClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContractItemClassification;
  }

  /**
   * No description
   * @tags contractItemClassification
   * @name ContractItemClassificationControllerFindAll
   * @summary Get all contractItemClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/contract-item-classification
   * @secure
   */
  export namespace ContractItemClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ContractItemClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ContractItemClassification[];
    };
  }

  /**
   * No description
   * @tags contractItemClassification
   * @name ContractItemClassificationControllerFindOne
   * @summary Get a contractItemClassification by id
   * @request GET:/api/v1/contract-item-classification/{id}
   * @secure
   */
  export namespace ContractItemClassificationControllerFindOne {
    export type RequestParams = {
      /** ContractItemClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ContractItemClassification;
  }

  /**
   * No description
   * @tags contractItemClassification
   * @name ContractItemClassificationControllerUpdate
   * @summary Update a contractItemClassification
   * @request PUT:/api/v1/contract-item-classification/{id}
   * @secure
   */
  export namespace ContractItemClassificationControllerUpdate {
    export type RequestParams = {
      /** ContractItemClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateContractItemClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContractItemClassification;
  }

  /**
   * No description
   * @tags contractItemClassification
   * @name ContractItemClassificationControllerRemove
   * @summary Delete a contractItemClassification
   * @request DELETE:/api/v1/contract-item-classification/{id}
   * @secure
   */
  export namespace ContractItemClassificationControllerRemove {
    export type RequestParams = {
      /** ContractItemClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags contractType
   * @name ContractTypeControllerCreate
   * @summary Create a new contractType
   * @request POST:/api/v1/contract-type
   * @secure
   */
  export namespace ContractTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateContractTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContractType;
  }

  /**
   * No description
   * @tags contractType
   * @name ContractTypeControllerFindAll
   * @summary Get all contractTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/contract-type
   * @secure
   */
  export namespace ContractTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ContractTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ContractType[];
    };
  }

  /**
   * No description
   * @tags contractType
   * @name ContractTypeControllerFindOne
   * @summary Get a contractType by id
   * @request GET:/api/v1/contract-type/{id}
   * @secure
   */
  export namespace ContractTypeControllerFindOne {
    export type RequestParams = {
      /** ContractTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ContractType;
  }

  /**
   * No description
   * @tags contractType
   * @name ContractTypeControllerUpdate
   * @summary Update a contractType
   * @request PUT:/api/v1/contract-type/{id}
   * @secure
   */
  export namespace ContractTypeControllerUpdate {
    export type RequestParams = {
      /** ContractTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateContractTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ContractType;
  }

  /**
   * No description
   * @tags contractType
   * @name ContractTypeControllerRemove
   * @summary Delete a contractType
   * @request DELETE:/api/v1/contract-type/{id}
   * @secure
   */
  export namespace ContractTypeControllerRemove {
    export type RequestParams = {
      /** ContractTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coordinateType
   * @name CoordinateTypeControllerCreate
   * @summary Create a new coordinateType
   * @request POST:/api/v1/coordinate-type
   * @secure
   */
  export namespace CoordinateTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCoordinateTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoordinateType;
  }

  /**
   * No description
   * @tags coordinateType
   * @name CoordinateTypeControllerFindAll
   * @summary Get all coordinateTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/coordinate-type
   * @secure
   */
  export namespace CoordinateTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CoordinateTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CoordinateType[];
    };
  }

  /**
   * No description
   * @tags coordinateType
   * @name CoordinateTypeControllerFindOne
   * @summary Get a coordinateType by id
   * @request GET:/api/v1/coordinate-type/{id}
   * @secure
   */
  export namespace CoordinateTypeControllerFindOne {
    export type RequestParams = {
      /** CoordinateTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CoordinateType;
  }

  /**
   * No description
   * @tags coordinateType
   * @name CoordinateTypeControllerUpdate
   * @summary Update a coordinateType
   * @request PUT:/api/v1/coordinate-type/{id}
   * @secure
   */
  export namespace CoordinateTypeControllerUpdate {
    export type RequestParams = {
      /** CoordinateTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCoordinateTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoordinateType;
  }

  /**
   * No description
   * @tags coordinateType
   * @name CoordinateTypeControllerRemove
   * @summary Delete a coordinateType
   * @request DELETE:/api/v1/coordinate-type/{id}
   * @secure
   */
  export namespace CoordinateTypeControllerRemove {
    export type RequestParams = {
      /** CoordinateTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coreDiameter
   * @name CoreDiameterControllerCreate
   * @summary Create a new coreDiameter
   * @request POST:/api/v1/core-diameter
   * @secure
   */
  export namespace CoreDiameterControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCoreDiameterDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreDiameter;
  }

  /**
   * No description
   * @tags coreDiameter
   * @name CoreDiameterControllerFindAll
   * @summary Get all coreDiameters with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/core-diameter
   * @secure
   */
  export namespace CoreDiameterControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CoreDiameterControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CoreDiameter[];
    };
  }

  /**
   * No description
   * @tags coreDiameter
   * @name CoreDiameterControllerFindOne
   * @summary Get a coreDiameter by id
   * @request GET:/api/v1/core-diameter/{id}
   * @secure
   */
  export namespace CoreDiameterControllerFindOne {
    export type RequestParams = {
      /** CoreDiameterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CoreDiameter;
  }

  /**
   * No description
   * @tags coreDiameter
   * @name CoreDiameterControllerUpdate
   * @summary Update a coreDiameter
   * @request PUT:/api/v1/core-diameter/{id}
   * @secure
   */
  export namespace CoreDiameterControllerUpdate {
    export type RequestParams = {
      /** CoreDiameterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCoreDiameterDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreDiameter;
  }

  /**
   * No description
   * @tags coreDiameter
   * @name CoreDiameterControllerRemove
   * @summary Delete a coreDiameter
   * @request DELETE:/api/v1/core-diameter/{id}
   * @secure
   */
  export namespace CoreDiameterControllerRemove {
    export type RequestParams = {
      /** CoreDiameterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags coreQuality
   * @name CoreQualityControllerCreate
   * @summary Create a new coreQuality
   * @request POST:/api/v1/core-quality
   * @secure
   */
  export namespace CoreQualityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCoreQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreQuality;
  }

  /**
   * No description
   * @tags coreQuality
   * @name CoreQualityControllerFindAll
   * @summary Get all coreQualitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/core-quality
   * @secure
   */
  export namespace CoreQualityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CoreQualityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CoreQuality[];
    };
  }

  /**
   * No description
   * @tags coreQuality
   * @name CoreQualityControllerFindOne
   * @summary Get a coreQuality by id
   * @request GET:/api/v1/core-quality/{id}
   * @secure
   */
  export namespace CoreQualityControllerFindOne {
    export type RequestParams = {
      /** CoreQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CoreQuality;
  }

  /**
   * No description
   * @tags coreQuality
   * @name CoreQualityControllerUpdate
   * @summary Update a coreQuality
   * @request PUT:/api/v1/core-quality/{id}
   * @secure
   */
  export namespace CoreQualityControllerUpdate {
    export type RequestParams = {
      /** CoreQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCoreQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = CoreQuality;
  }

  /**
   * No description
   * @tags coreQuality
   * @name CoreQualityControllerRemove
   * @summary Delete a coreQuality
   * @request DELETE:/api/v1/core-quality/{id}
   * @secure
   */
  export namespace CoreQualityControllerRemove {
    export type RequestParams = {
      /** CoreQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags costCodeReportType
   * @name CostCodeReportTypeControllerCreate
   * @summary Create a new costCodeReportType
   * @request POST:/api/v1/cost-code-report-type
   * @secure
   */
  export namespace CostCodeReportTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCostCodeReportTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CostCodeReportType;
  }

  /**
   * No description
   * @tags costCodeReportType
   * @name CostCodeReportTypeControllerFindAll
   * @summary Get all costCodeReportTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/cost-code-report-type
   * @secure
   */
  export namespace CostCodeReportTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CostCodeReportTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CostCodeReportType[];
    };
  }

  /**
   * No description
   * @tags costCodeReportType
   * @name CostCodeReportTypeControllerFindOne
   * @summary Get a costCodeReportType by id
   * @request GET:/api/v1/cost-code-report-type/{id}
   * @secure
   */
  export namespace CostCodeReportTypeControllerFindOne {
    export type RequestParams = {
      /** CostCodeReportTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CostCodeReportType;
  }

  /**
   * No description
   * @tags costCodeReportType
   * @name CostCodeReportTypeControllerUpdate
   * @summary Update a costCodeReportType
   * @request PUT:/api/v1/cost-code-report-type/{id}
   * @secure
   */
  export namespace CostCodeReportTypeControllerUpdate {
    export type RequestParams = {
      /** CostCodeReportTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCostCodeReportTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CostCodeReportType;
  }

  /**
   * No description
   * @tags costCodeReportType
   * @name CostCodeReportTypeControllerRemove
   * @summary Delete a costCodeReportType
   * @request DELETE:/api/v1/cost-code-report-type/{id}
   * @secure
   */
  export namespace CostCodeReportTypeControllerRemove {
    export type RequestParams = {
      /** CostCodeReportTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags costCodes
   * @name CostCodesControllerCreate
   * @summary Create a new costCodes
   * @request POST:/api/v1/cost-codes
   * @secure
   */
  export namespace CostCodesControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCostCodesDto;
    export type RequestHeaders = {};
    export type ResponseBody = CostCodes;
  }

  /**
   * No description
   * @tags costCodes
   * @name CostCodesControllerFindAll
   * @summary Get all costCodess with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/cost-codes
   * @secure
   */
  export namespace CostCodesControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CostCodesControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CostCodes[];
    };
  }

  /**
   * No description
   * @tags costCodes
   * @name CostCodesControllerFindOne
   * @summary Get a costCodes by id
   * @request GET:/api/v1/cost-codes/{id}
   * @secure
   */
  export namespace CostCodesControllerFindOne {
    export type RequestParams = {
      /** CostCodesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CostCodes;
  }

  /**
   * No description
   * @tags costCodes
   * @name CostCodesControllerUpdate
   * @summary Update a costCodes
   * @request PUT:/api/v1/cost-codes/{id}
   * @secure
   */
  export namespace CostCodesControllerUpdate {
    export type RequestParams = {
      /** CostCodesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCostCodesDto;
    export type RequestHeaders = {};
    export type ResponseBody = CostCodes;
  }

  /**
   * No description
   * @tags costCodes
   * @name CostCodesControllerRemove
   * @summary Delete a costCodes
   * @request DELETE:/api/v1/cost-codes/{id}
   * @secure
   */
  export namespace CostCodesControllerRemove {
    export type RequestParams = {
      /** CostCodesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags country
   * @name CountryControllerCreate
   * @summary Create a new country
   * @request POST:/api/v1/country
   * @secure
   */
  export namespace CountryControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCountryDto;
    export type RequestHeaders = {};
    export type ResponseBody = Country;
  }

  /**
   * No description
   * @tags country
   * @name CountryControllerFindAll
   * @summary Get all countrys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/country
   * @secure
   */
  export namespace CountryControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CountryControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Country[];
    };
  }

  /**
   * No description
   * @tags country
   * @name CountryControllerFindOne
   * @summary Get a country by id
   * @request GET:/api/v1/country/{id}
   * @secure
   */
  export namespace CountryControllerFindOne {
    export type RequestParams = {
      /** CountryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Country;
  }

  /**
   * No description
   * @tags country
   * @name CountryControllerUpdate
   * @summary Update a country
   * @request PUT:/api/v1/country/{id}
   * @secure
   */
  export namespace CountryControllerUpdate {
    export type RequestParams = {
      /** CountryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCountryDto;
    export type RequestHeaders = {};
    export type ResponseBody = Country;
  }

  /**
   * No description
   * @tags country
   * @name CountryControllerRemove
   * @summary Delete a country
   * @request DELETE:/api/v1/country/{id}
   * @secure
   */
  export namespace CountryControllerRemove {
    export type RequestParams = {
      /** CountryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags currencyCode
   * @name CurrencyCodeControllerCreate
   * @summary Create a new currencyCode
   * @request POST:/api/v1/currency-code
   * @secure
   */
  export namespace CurrencyCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCurrencyCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CurrencyCode;
  }

  /**
   * No description
   * @tags currencyCode
   * @name CurrencyCodeControllerFindAll
   * @summary Get all currencyCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/currency-code
   * @secure
   */
  export namespace CurrencyCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: CurrencyCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: CurrencyCode[];
    };
  }

  /**
   * No description
   * @tags currencyCode
   * @name CurrencyCodeControllerFindOne
   * @summary Get a currencyCode by id
   * @request GET:/api/v1/currency-code/{id}
   * @secure
   */
  export namespace CurrencyCodeControllerFindOne {
    export type RequestParams = {
      /** CurrencyCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CurrencyCode;
  }

  /**
   * No description
   * @tags currencyCode
   * @name CurrencyCodeControllerUpdate
   * @summary Update a currencyCode
   * @request PUT:/api/v1/currency-code/{id}
   * @secure
   */
  export namespace CurrencyCodeControllerUpdate {
    export type RequestParams = {
      /** CurrencyCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCurrencyCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = CurrencyCode;
  }

  /**
   * No description
   * @tags currencyCode
   * @name CurrencyCodeControllerRemove
   * @summary Delete a currencyCode
   * @request DELETE:/api/v1/currency-code/{id}
   * @secure
   */
  export namespace CurrencyCodeControllerRemove {
    export type RequestParams = {
      /** CurrencyCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags department
   * @name DepartmentControllerCreate
   * @summary Create a new department
   * @request POST:/api/v1/department
   * @secure
   */
  export namespace DepartmentControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDepartmentDto;
    export type RequestHeaders = {};
    export type ResponseBody = Department;
  }

  /**
   * No description
   * @tags department
   * @name DepartmentControllerFindAll
   * @summary Get all departments with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/department
   * @secure
   */
  export namespace DepartmentControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DepartmentControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Department[];
    };
  }

  /**
   * No description
   * @tags department
   * @name DepartmentControllerFindOne
   * @summary Get a department by id
   * @request GET:/api/v1/department/{id}
   * @secure
   */
  export namespace DepartmentControllerFindOne {
    export type RequestParams = {
      /** DepartmentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Department;
  }

  /**
   * No description
   * @tags department
   * @name DepartmentControllerUpdate
   * @summary Update a department
   * @request PUT:/api/v1/department/{id}
   * @secure
   */
  export namespace DepartmentControllerUpdate {
    export type RequestParams = {
      /** DepartmentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDepartmentDto;
    export type RequestHeaders = {};
    export type ResponseBody = Department;
  }

  /**
   * No description
   * @tags department
   * @name DepartmentControllerRemove
   * @summary Delete a department
   * @request DELETE:/api/v1/department/{id}
   * @secure
   */
  export namespace DepartmentControllerRemove {
    export type RequestParams = {
      /** DepartmentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags dispatchPrefix
   * @name DispatchPrefixControllerCreate
   * @summary Create a new dispatchPrefix
   * @request POST:/api/v1/dispatch-prefix
   * @secure
   */
  export namespace DispatchPrefixControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDispatchPrefixDto;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchPrefix;
  }

  /**
   * No description
   * @tags dispatchPrefix
   * @name DispatchPrefixControllerFindAll
   * @summary Get all dispatchPrefixs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/dispatch-prefix
   * @secure
   */
  export namespace DispatchPrefixControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DispatchPrefixControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DispatchPrefix[];
    };
  }

  /**
   * No description
   * @tags dispatchPrefix
   * @name DispatchPrefixControllerFindOne
   * @summary Get a dispatchPrefix by id
   * @request GET:/api/v1/dispatch-prefix/{id}
   * @secure
   */
  export namespace DispatchPrefixControllerFindOne {
    export type RequestParams = {
      /** DispatchPrefixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchPrefix;
  }

  /**
   * No description
   * @tags dispatchPrefix
   * @name DispatchPrefixControllerUpdate
   * @summary Update a dispatchPrefix
   * @request PUT:/api/v1/dispatch-prefix/{id}
   * @secure
   */
  export namespace DispatchPrefixControllerUpdate {
    export type RequestParams = {
      /** DispatchPrefixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDispatchPrefixDto;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchPrefix;
  }

  /**
   * No description
   * @tags dispatchPrefix
   * @name DispatchPrefixControllerRemove
   * @summary Delete a dispatchPrefix
   * @request DELETE:/api/v1/dispatch-prefix/{id}
   * @secure
   */
  export namespace DispatchPrefixControllerRemove {
    export type RequestParams = {
      /** DispatchPrefixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags dispatchPulpStatus
   * @name DispatchPulpStatusControllerCreate
   * @summary Create a new dispatchPulpStatus
   * @request POST:/api/v1/dispatch-pulp-status
   * @secure
   */
  export namespace DispatchPulpStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDispatchPulpStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchPulpStatus;
  }

  /**
   * No description
   * @tags dispatchPulpStatus
   * @name DispatchPulpStatusControllerFindAll
   * @summary Get all dispatchPulpStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/dispatch-pulp-status
   * @secure
   */
  export namespace DispatchPulpStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DispatchPulpStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DispatchPulpStatus[];
    };
  }

  /**
   * No description
   * @tags dispatchPulpStatus
   * @name DispatchPulpStatusControllerFindOne
   * @summary Get a dispatchPulpStatus by id
   * @request GET:/api/v1/dispatch-pulp-status/{id}
   * @secure
   */
  export namespace DispatchPulpStatusControllerFindOne {
    export type RequestParams = {
      /** DispatchPulpStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchPulpStatus;
  }

  /**
   * No description
   * @tags dispatchPulpStatus
   * @name DispatchPulpStatusControllerUpdate
   * @summary Update a dispatchPulpStatus
   * @request PUT:/api/v1/dispatch-pulp-status/{id}
   * @secure
   */
  export namespace DispatchPulpStatusControllerUpdate {
    export type RequestParams = {
      /** DispatchPulpStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDispatchPulpStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchPulpStatus;
  }

  /**
   * No description
   * @tags dispatchPulpStatus
   * @name DispatchPulpStatusControllerRemove
   * @summary Delete a dispatchPulpStatus
   * @request DELETE:/api/v1/dispatch-pulp-status/{id}
   * @secure
   */
  export namespace DispatchPulpStatusControllerRemove {
    export type RequestParams = {
      /** DispatchPulpStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags dispatchStatus
   * @name DispatchStatusControllerCreate
   * @summary Create a new dispatchStatus
   * @request POST:/api/v1/dispatch-status
   * @secure
   */
  export namespace DispatchStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDispatchStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchStatus;
  }

  /**
   * No description
   * @tags dispatchStatus
   * @name DispatchStatusControllerFindAll
   * @summary Get all dispatchStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/dispatch-status
   * @secure
   */
  export namespace DispatchStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DispatchStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DispatchStatus[];
    };
  }

  /**
   * No description
   * @tags dispatchStatus
   * @name DispatchStatusControllerFindOne
   * @summary Get a dispatchStatus by id
   * @request GET:/api/v1/dispatch-status/{id}
   * @secure
   */
  export namespace DispatchStatusControllerFindOne {
    export type RequestParams = {
      /** DispatchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchStatus;
  }

  /**
   * No description
   * @tags dispatchStatus
   * @name DispatchStatusControllerUpdate
   * @summary Update a dispatchStatus
   * @request PUT:/api/v1/dispatch-status/{id}
   * @secure
   */
  export namespace DispatchStatusControllerUpdate {
    export type RequestParams = {
      /** DispatchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDispatchStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = DispatchStatus;
  }

  /**
   * No description
   * @tags dispatchStatus
   * @name DispatchStatusControllerRemove
   * @summary Delete a dispatchStatus
   * @request DELETE:/api/v1/dispatch-status/{id}
   * @secure
   */
  export namespace DispatchStatusControllerRemove {
    export type RequestParams = {
      /** DispatchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags domainCode
   * @name DomainCodeControllerCreate
   * @summary Create a new domainCode
   * @request POST:/api/v1/domain-code
   * @secure
   */
  export namespace DomainCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDomainCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DomainCode;
  }

  /**
   * No description
   * @tags domainCode
   * @name DomainCodeControllerFindAll
   * @summary Get all domainCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/domain-code
   * @secure
   */
  export namespace DomainCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DomainCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DomainCode[];
    };
  }

  /**
   * No description
   * @tags domainCode
   * @name DomainCodeControllerFindOne
   * @summary Get a domainCode by id
   * @request GET:/api/v1/domain-code/{id}
   * @secure
   */
  export namespace DomainCodeControllerFindOne {
    export type RequestParams = {
      /** DomainCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DomainCode;
  }

  /**
   * No description
   * @tags domainCode
   * @name DomainCodeControllerUpdate
   * @summary Update a domainCode
   * @request PUT:/api/v1/domain-code/{id}
   * @secure
   */
  export namespace DomainCodeControllerUpdate {
    export type RequestParams = {
      /** DomainCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDomainCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DomainCode;
  }

  /**
   * No description
   * @tags domainCode
   * @name DomainCodeControllerRemove
   * @summary Delete a domainCode
   * @request DELETE:/api/v1/domain-code/{id}
   * @secure
   */
  export namespace DomainCodeControllerRemove {
    export type RequestParams = {
      /** DomainCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags downHoleSurveyMethod
   * @name DownHoleSurveyMethodControllerCreate
   * @summary Create a new downHoleSurveyMethod
   * @request POST:/api/v1/down-hole-survey-method
   * @secure
   */
  export namespace DownHoleSurveyMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDownHoleSurveyMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = DownHoleSurveyMethod;
  }

  /**
   * No description
   * @tags downHoleSurveyMethod
   * @name DownHoleSurveyMethodControllerFindAll
   * @summary Get all downHoleSurveyMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/down-hole-survey-method
   * @secure
   */
  export namespace DownHoleSurveyMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DownHoleSurveyMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DownHoleSurveyMethod[];
    };
  }

  /**
   * No description
   * @tags downHoleSurveyMethod
   * @name DownHoleSurveyMethodControllerFindOne
   * @summary Get a downHoleSurveyMethod by id
   * @request GET:/api/v1/down-hole-survey-method/{id}
   * @secure
   */
  export namespace DownHoleSurveyMethodControllerFindOne {
    export type RequestParams = {
      /** DownHoleSurveyMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DownHoleSurveyMethod;
  }

  /**
   * No description
   * @tags downHoleSurveyMethod
   * @name DownHoleSurveyMethodControllerUpdate
   * @summary Update a downHoleSurveyMethod
   * @request PUT:/api/v1/down-hole-survey-method/{id}
   * @secure
   */
  export namespace DownHoleSurveyMethodControllerUpdate {
    export type RequestParams = {
      /** DownHoleSurveyMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDownHoleSurveyMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = DownHoleSurveyMethod;
  }

  /**
   * No description
   * @tags downHoleSurveyMethod
   * @name DownHoleSurveyMethodControllerRemove
   * @summary Delete a downHoleSurveyMethod
   * @request DELETE:/api/v1/down-hole-survey-method/{id}
   * @secure
   */
  export namespace DownHoleSurveyMethodControllerRemove {
    export type RequestParams = {
      /** DownHoleSurveyMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillPatternCode
   * @name DrillPatternCodeControllerCreate
   * @summary Create a new drillPatternCode
   * @request POST:/api/v1/drill-pattern-code
   * @secure
   */
  export namespace DrillPatternCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillPatternCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPatternCode;
  }

  /**
   * No description
   * @tags drillPatternCode
   * @name DrillPatternCodeControllerFindAll
   * @summary Get all drillPatternCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-pattern-code
   * @secure
   */
  export namespace DrillPatternCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillPatternCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillPatternCode[];
    };
  }

  /**
   * No description
   * @tags drillPatternCode
   * @name DrillPatternCodeControllerFindOne
   * @summary Get a drillPatternCode by id
   * @request GET:/api/v1/drill-pattern-code/{id}
   * @secure
   */
  export namespace DrillPatternCodeControllerFindOne {
    export type RequestParams = {
      /** DrillPatternCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPatternCode;
  }

  /**
   * No description
   * @tags drillPatternCode
   * @name DrillPatternCodeControllerUpdate
   * @summary Update a drillPatternCode
   * @request PUT:/api/v1/drill-pattern-code/{id}
   * @secure
   */
  export namespace DrillPatternCodeControllerUpdate {
    export type RequestParams = {
      /** DrillPatternCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillPatternCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPatternCode;
  }

  /**
   * No description
   * @tags drillPatternCode
   * @name DrillPatternCodeControllerRemove
   * @summary Delete a drillPatternCode
   * @request DELETE:/api/v1/drill-pattern-code/{id}
   * @secure
   */
  export namespace DrillPatternCodeControllerRemove {
    export type RequestParams = {
      /** DrillPatternCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillPatternType
   * @name DrillPatternTypeControllerCreate
   * @summary Create a new drillPatternType
   * @request POST:/api/v1/drill-pattern-type
   * @secure
   */
  export namespace DrillPatternTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillPatternTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPatternType;
  }

  /**
   * No description
   * @tags drillPatternType
   * @name DrillPatternTypeControllerFindAll
   * @summary Get all drillPatternTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-pattern-type
   * @secure
   */
  export namespace DrillPatternTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillPatternTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillPatternType[];
    };
  }

  /**
   * No description
   * @tags drillPatternType
   * @name DrillPatternTypeControllerFindOne
   * @summary Get a drillPatternType by id
   * @request GET:/api/v1/drill-pattern-type/{id}
   * @secure
   */
  export namespace DrillPatternTypeControllerFindOne {
    export type RequestParams = {
      /** DrillPatternTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPatternType;
  }

  /**
   * No description
   * @tags drillPatternType
   * @name DrillPatternTypeControllerUpdate
   * @summary Update a drillPatternType
   * @request PUT:/api/v1/drill-pattern-type/{id}
   * @secure
   */
  export namespace DrillPatternTypeControllerUpdate {
    export type RequestParams = {
      /** DrillPatternTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillPatternTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPatternType;
  }

  /**
   * No description
   * @tags drillPatternType
   * @name DrillPatternTypeControllerRemove
   * @summary Delete a drillPatternType
   * @request DELETE:/api/v1/drill-pattern-type/{id}
   * @secure
   */
  export namespace DrillPatternTypeControllerRemove {
    export type RequestParams = {
      /** DrillPatternTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillPlanStatus
   * @name DrillPlanStatusControllerCreate
   * @summary Create a new drillPlanStatus
   * @request POST:/api/v1/drill-plan-status
   * @secure
   */
  export namespace DrillPlanStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillPlanStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPlanStatus;
  }

  /**
   * No description
   * @tags drillPlanStatus
   * @name DrillPlanStatusControllerFindAll
   * @summary Get all drillPlanStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-plan-status
   * @secure
   */
  export namespace DrillPlanStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillPlanStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillPlanStatus[];
    };
  }

  /**
   * No description
   * @tags drillPlanStatus
   * @name DrillPlanStatusControllerFindOne
   * @summary Get a drillPlanStatus by id
   * @request GET:/api/v1/drill-plan-status/{id}
   * @secure
   */
  export namespace DrillPlanStatusControllerFindOne {
    export type RequestParams = {
      /** DrillPlanStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPlanStatus;
  }

  /**
   * No description
   * @tags drillPlanStatus
   * @name DrillPlanStatusControllerUpdate
   * @summary Update a drillPlanStatus
   * @request PUT:/api/v1/drill-plan-status/{id}
   * @secure
   */
  export namespace DrillPlanStatusControllerUpdate {
    export type RequestParams = {
      /** DrillPlanStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillPlanStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillPlanStatus;
  }

  /**
   * No description
   * @tags drillPlanStatus
   * @name DrillPlanStatusControllerRemove
   * @summary Delete a drillPlanStatus
   * @request DELETE:/api/v1/drill-plan-status/{id}
   * @secure
   */
  export namespace DrillPlanStatusControllerRemove {
    export type RequestParams = {
      /** DrillPlanStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillSize
   * @name DrillSizeControllerCreate
   * @summary Create a new drillSize
   * @request POST:/api/v1/drill-size
   * @secure
   */
  export namespace DrillSizeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillSizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillSize;
  }

  /**
   * No description
   * @tags drillSize
   * @name DrillSizeControllerFindAll
   * @summary Get all drillSizes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-size
   * @secure
   */
  export namespace DrillSizeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillSizeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillSize[];
    };
  }

  /**
   * No description
   * @tags drillSize
   * @name DrillSizeControllerFindOne
   * @summary Get a drillSize by id
   * @request GET:/api/v1/drill-size/{id}
   * @secure
   */
  export namespace DrillSizeControllerFindOne {
    export type RequestParams = {
      /** DrillSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillSize;
  }

  /**
   * No description
   * @tags drillSize
   * @name DrillSizeControllerUpdate
   * @summary Update a drillSize
   * @request PUT:/api/v1/drill-size/{id}
   * @secure
   */
  export namespace DrillSizeControllerUpdate {
    export type RequestParams = {
      /** DrillSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillSizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillSize;
  }

  /**
   * No description
   * @tags drillSize
   * @name DrillSizeControllerRemove
   * @summary Delete a drillSize
   * @request DELETE:/api/v1/drill-size/{id}
   * @secure
   */
  export namespace DrillSizeControllerRemove {
    export type RequestParams = {
      /** DrillSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags drillType
   * @name DrillTypeControllerCreate
   * @summary Create a new drillType
   * @request POST:/api/v1/drill-type
   * @secure
   */
  export namespace DrillTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDrillTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillType;
  }

  /**
   * No description
   * @tags drillType
   * @name DrillTypeControllerFindAll
   * @summary Get all drillTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/drill-type
   * @secure
   */
  export namespace DrillTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DrillTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: DrillType[];
    };
  }

  /**
   * No description
   * @tags drillType
   * @name DrillTypeControllerFindOne
   * @summary Get a drillType by id
   * @request GET:/api/v1/drill-type/{id}
   * @secure
   */
  export namespace DrillTypeControllerFindOne {
    export type RequestParams = {
      /** DrillTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DrillType;
  }

  /**
   * No description
   * @tags drillType
   * @name DrillTypeControllerUpdate
   * @summary Update a drillType
   * @request PUT:/api/v1/drill-type/{id}
   * @secure
   */
  export namespace DrillTypeControllerUpdate {
    export type RequestParams = {
      /** DrillTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDrillTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = DrillType;
  }

  /**
   * No description
   * @tags drillType
   * @name DrillTypeControllerRemove
   * @summary Delete a drillType
   * @request DELETE:/api/v1/drill-type/{id}
   * @secure
   */
  export namespace DrillTypeControllerRemove {
    export type RequestParams = {
      /** DrillTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags entityType
   * @name EntityTypeControllerCreate
   * @summary Create a new entityType
   * @request POST:/api/v1/entity-type
   * @secure
   */
  export namespace EntityTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateEntityTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = EntityType;
  }

  /**
   * No description
   * @tags entityType
   * @name EntityTypeControllerFindAll
   * @summary Get all entityTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/entity-type
   * @secure
   */
  export namespace EntityTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: EntityTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: EntityType[];
    };
  }

  /**
   * No description
   * @tags entityType
   * @name EntityTypeControllerFindOne
   * @summary Get a entityType by id
   * @request GET:/api/v1/entity-type/{id}
   * @secure
   */
  export namespace EntityTypeControllerFindOne {
    export type RequestParams = {
      /** EntityTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EntityType;
  }

  /**
   * No description
   * @tags entityType
   * @name EntityTypeControllerUpdate
   * @summary Update a entityType
   * @request PUT:/api/v1/entity-type/{id}
   * @secure
   */
  export namespace EntityTypeControllerUpdate {
    export type RequestParams = {
      /** EntityTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateEntityTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = EntityType;
  }

  /**
   * No description
   * @tags entityType
   * @name EntityTypeControllerRemove
   * @summary Delete a entityType
   * @request DELETE:/api/v1/entity-type/{id}
   * @secure
   */
  export namespace EntityTypeControllerRemove {
    export type RequestParams = {
      /** EntityTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags eventCode
   * @name EventCodeControllerCreate
   * @summary Create a new eventCode
   * @request POST:/api/v1/event-code
   * @secure
   */
  export namespace EventCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateEventCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = EventCode;
  }

  /**
   * No description
   * @tags eventCode
   * @name EventCodeControllerFindAll
   * @summary Get all eventCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/event-code
   * @secure
   */
  export namespace EventCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: EventCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: EventCode[];
    };
  }

  /**
   * No description
   * @tags eventCode
   * @name EventCodeControllerFindOne
   * @summary Get a eventCode by id
   * @request GET:/api/v1/event-code/{id}
   * @secure
   */
  export namespace EventCodeControllerFindOne {
    export type RequestParams = {
      /** EventCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = EventCode;
  }

  /**
   * No description
   * @tags eventCode
   * @name EventCodeControllerUpdate
   * @summary Update a eventCode
   * @request PUT:/api/v1/event-code/{id}
   * @secure
   */
  export namespace EventCodeControllerUpdate {
    export type RequestParams = {
      /** EventCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateEventCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = EventCode;
  }

  /**
   * No description
   * @tags eventCode
   * @name EventCodeControllerRemove
   * @summary Delete a eventCode
   * @request DELETE:/api/v1/event-code/{id}
   * @secure
   */
  export namespace EventCodeControllerRemove {
    export type RequestParams = {
      /** EventCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags facingDirection
   * @name FacingDirectionControllerCreate
   * @summary Create a new facingDirection
   * @request POST:/api/v1/facing-direction
   * @secure
   */
  export namespace FacingDirectionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFacingDirectionDto;
    export type RequestHeaders = {};
    export type ResponseBody = FacingDirection;
  }

  /**
   * No description
   * @tags facingDirection
   * @name FacingDirectionControllerFindAll
   * @summary Get all facingDirections with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/facing-direction
   * @secure
   */
  export namespace FacingDirectionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FacingDirectionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FacingDirection[];
    };
  }

  /**
   * No description
   * @tags facingDirection
   * @name FacingDirectionControllerFindOne
   * @summary Get a facingDirection by id
   * @request GET:/api/v1/facing-direction/{id}
   * @secure
   */
  export namespace FacingDirectionControllerFindOne {
    export type RequestParams = {
      /** FacingDirectionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FacingDirection;
  }

  /**
   * No description
   * @tags facingDirection
   * @name FacingDirectionControllerUpdate
   * @summary Update a facingDirection
   * @request PUT:/api/v1/facing-direction/{id}
   * @secure
   */
  export namespace FacingDirectionControllerUpdate {
    export type RequestParams = {
      /** FacingDirectionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFacingDirectionDto;
    export type RequestHeaders = {};
    export type ResponseBody = FacingDirection;
  }

  /**
   * No description
   * @tags facingDirection
   * @name FacingDirectionControllerRemove
   * @summary Delete a facingDirection
   * @request DELETE:/api/v1/facing-direction/{id}
   * @secure
   */
  export namespace FacingDirectionControllerRemove {
    export type RequestParams = {
      /** FacingDirectionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags failureType
   * @name FailureTypeControllerCreate
   * @summary Create a new failureType
   * @request POST:/api/v1/failure-type
   * @secure
   */
  export namespace FailureTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFailureTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = FailureType;
  }

  /**
   * No description
   * @tags failureType
   * @name FailureTypeControllerFindAll
   * @summary Get all failureTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/failure-type
   * @secure
   */
  export namespace FailureTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FailureTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FailureType[];
    };
  }

  /**
   * No description
   * @tags failureType
   * @name FailureTypeControllerFindOne
   * @summary Get a failureType by id
   * @request GET:/api/v1/failure-type/{id}
   * @secure
   */
  export namespace FailureTypeControllerFindOne {
    export type RequestParams = {
      /** FailureTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FailureType;
  }

  /**
   * No description
   * @tags failureType
   * @name FailureTypeControllerUpdate
   * @summary Update a failureType
   * @request PUT:/api/v1/failure-type/{id}
   * @secure
   */
  export namespace FailureTypeControllerUpdate {
    export type RequestParams = {
      /** FailureTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFailureTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = FailureType;
  }

  /**
   * No description
   * @tags failureType
   * @name FailureTypeControllerRemove
   * @summary Delete a failureType
   * @request DELETE:/api/v1/failure-type/{id}
   * @secure
   */
  export namespace FailureTypeControllerRemove {
    export type RequestParams = {
      /** FailureTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags faultId
   * @name FaultIdControllerCreate
   * @summary Create a new faultId
   * @request POST:/api/v1/fault-id
   * @secure
   */
  export namespace FaultIdControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFaultIdDto;
    export type RequestHeaders = {};
    export type ResponseBody = FaultId;
  }

  /**
   * No description
   * @tags faultId
   * @name FaultIdControllerFindAll
   * @summary Get all faultIds with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/fault-id
   * @secure
   */
  export namespace FaultIdControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FaultIdControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FaultId[];
    };
  }

  /**
   * No description
   * @tags faultId
   * @name FaultIdControllerFindOne
   * @summary Get a faultId by id
   * @request GET:/api/v1/fault-id/{id}
   * @secure
   */
  export namespace FaultIdControllerFindOne {
    export type RequestParams = {
      /** FaultIdId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FaultId;
  }

  /**
   * No description
   * @tags faultId
   * @name FaultIdControllerUpdate
   * @summary Update a faultId
   * @request PUT:/api/v1/fault-id/{id}
   * @secure
   */
  export namespace FaultIdControllerUpdate {
    export type RequestParams = {
      /** FaultIdId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFaultIdDto;
    export type RequestHeaders = {};
    export type ResponseBody = FaultId;
  }

  /**
   * No description
   * @tags faultId
   * @name FaultIdControllerRemove
   * @summary Delete a faultId
   * @request DELETE:/api/v1/fault-id/{id}
   * @secure
   */
  export namespace FaultIdControllerRemove {
    export type RequestParams = {
      /** FaultIdId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags fractureCountAlignment
   * @name FractureCountAlignmentControllerCreate
   * @summary Create a new fractureCountAlignment
   * @request POST:/api/v1/fracture-count-alignment
   * @secure
   */
  export namespace FractureCountAlignmentControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFractureCountAlignmentDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountAlignment;
  }

  /**
   * No description
   * @tags fractureCountAlignment
   * @name FractureCountAlignmentControllerFindAll
   * @summary Get all fractureCountAlignments with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/fracture-count-alignment
   * @secure
   */
  export namespace FractureCountAlignmentControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FractureCountAlignmentControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FractureCountAlignment[];
    };
  }

  /**
   * No description
   * @tags fractureCountAlignment
   * @name FractureCountAlignmentControllerFindOne
   * @summary Get a fractureCountAlignment by id
   * @request GET:/api/v1/fracture-count-alignment/{id}
   * @secure
   */
  export namespace FractureCountAlignmentControllerFindOne {
    export type RequestParams = {
      /** FractureCountAlignmentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountAlignment;
  }

  /**
   * No description
   * @tags fractureCountAlignment
   * @name FractureCountAlignmentControllerUpdate
   * @summary Update a fractureCountAlignment
   * @request PUT:/api/v1/fracture-count-alignment/{id}
   * @secure
   */
  export namespace FractureCountAlignmentControllerUpdate {
    export type RequestParams = {
      /** FractureCountAlignmentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFractureCountAlignmentDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountAlignment;
  }

  /**
   * No description
   * @tags fractureCountAlignment
   * @name FractureCountAlignmentControllerRemove
   * @summary Delete a fractureCountAlignment
   * @request DELETE:/api/v1/fracture-count-alignment/{id}
   * @secure
   */
  export namespace FractureCountAlignmentControllerRemove {
    export type RequestParams = {
      /** FractureCountAlignmentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags fractureCountEmboitement
   * @name FractureCountEmboitementControllerCreate
   * @summary Create a new fractureCountEmboitement
   * @request POST:/api/v1/fracture-count-emboitement
   * @secure
   */
  export namespace FractureCountEmboitementControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFractureCountEmboitementDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountEmboitement;
  }

  /**
   * No description
   * @tags fractureCountEmboitement
   * @name FractureCountEmboitementControllerFindAll
   * @summary Get all fractureCountEmboitements with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/fracture-count-emboitement
   * @secure
   */
  export namespace FractureCountEmboitementControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FractureCountEmboitementControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FractureCountEmboitement[];
    };
  }

  /**
   * No description
   * @tags fractureCountEmboitement
   * @name FractureCountEmboitementControllerFindOne
   * @summary Get a fractureCountEmboitement by id
   * @request GET:/api/v1/fracture-count-emboitement/{id}
   * @secure
   */
  export namespace FractureCountEmboitementControllerFindOne {
    export type RequestParams = {
      /** FractureCountEmboitementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountEmboitement;
  }

  /**
   * No description
   * @tags fractureCountEmboitement
   * @name FractureCountEmboitementControllerUpdate
   * @summary Update a fractureCountEmboitement
   * @request PUT:/api/v1/fracture-count-emboitement/{id}
   * @secure
   */
  export namespace FractureCountEmboitementControllerUpdate {
    export type RequestParams = {
      /** FractureCountEmboitementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFractureCountEmboitementDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountEmboitement;
  }

  /**
   * No description
   * @tags fractureCountEmboitement
   * @name FractureCountEmboitementControllerRemove
   * @summary Delete a fractureCountEmboitement
   * @request DELETE:/api/v1/fracture-count-emboitement/{id}
   * @secure
   */
  export namespace FractureCountEmboitementControllerRemove {
    export type RequestParams = {
      /** FractureCountEmboitementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags fractureCountLineQuality
   * @name FractureCountLineQualityControllerCreate
   * @summary Create a new fractureCountLineQuality
   * @request POST:/api/v1/fracture-count-line-quality
   * @secure
   */
  export namespace FractureCountLineQualityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFractureCountLineQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountLineQuality;
  }

  /**
   * No description
   * @tags fractureCountLineQuality
   * @name FractureCountLineQualityControllerFindAll
   * @summary Get all fractureCountLineQualitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/fracture-count-line-quality
   * @secure
   */
  export namespace FractureCountLineQualityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FractureCountLineQualityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FractureCountLineQuality[];
    };
  }

  /**
   * No description
   * @tags fractureCountLineQuality
   * @name FractureCountLineQualityControllerFindOne
   * @summary Get a fractureCountLineQuality by id
   * @request GET:/api/v1/fracture-count-line-quality/{id}
   * @secure
   */
  export namespace FractureCountLineQualityControllerFindOne {
    export type RequestParams = {
      /** FractureCountLineQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountLineQuality;
  }

  /**
   * No description
   * @tags fractureCountLineQuality
   * @name FractureCountLineQualityControllerUpdate
   * @summary Update a fractureCountLineQuality
   * @request PUT:/api/v1/fracture-count-line-quality/{id}
   * @secure
   */
  export namespace FractureCountLineQualityControllerUpdate {
    export type RequestParams = {
      /** FractureCountLineQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFractureCountLineQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureCountLineQuality;
  }

  /**
   * No description
   * @tags fractureCountLineQuality
   * @name FractureCountLineQualityControllerRemove
   * @summary Delete a fractureCountLineQuality
   * @request DELETE:/api/v1/fracture-count-line-quality/{id}
   * @secure
   */
  export namespace FractureCountLineQualityControllerRemove {
    export type RequestParams = {
      /** FractureCountLineQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags fractureStyle
   * @name FractureStyleControllerCreate
   * @summary Create a new fractureStyle
   * @request POST:/api/v1/fracture-style
   * @secure
   */
  export namespace FractureStyleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateFractureStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureStyle;
  }

  /**
   * No description
   * @tags fractureStyle
   * @name FractureStyleControllerFindAll
   * @summary Get all fractureStyles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/fracture-style
   * @secure
   */
  export namespace FractureStyleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: FractureStyleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: FractureStyle[];
    };
  }

  /**
   * No description
   * @tags fractureStyle
   * @name FractureStyleControllerFindOne
   * @summary Get a fractureStyle by id
   * @request GET:/api/v1/fracture-style/{id}
   * @secure
   */
  export namespace FractureStyleControllerFindOne {
    export type RequestParams = {
      /** FractureStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = FractureStyle;
  }

  /**
   * No description
   * @tags fractureStyle
   * @name FractureStyleControllerUpdate
   * @summary Update a fractureStyle
   * @request PUT:/api/v1/fracture-style/{id}
   * @secure
   */
  export namespace FractureStyleControllerUpdate {
    export type RequestParams = {
      /** FractureStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateFractureStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = FractureStyle;
  }

  /**
   * No description
   * @tags fractureStyle
   * @name FractureStyleControllerRemove
   * @summary Delete a fractureStyle
   * @request DELETE:/api/v1/fracture-style/{id}
   * @secure
   */
  export namespace FractureStyleControllerRemove {
    export type RequestParams = {
      /** FractureStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geomorphology
   * @name GeomorphologyControllerCreate
   * @summary Create a new geomorphology
   * @request POST:/api/v1/geomorphology
   * @secure
   */
  export namespace GeomorphologyControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeomorphologyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Geomorphology;
  }

  /**
   * No description
   * @tags geomorphology
   * @name GeomorphologyControllerFindAll
   * @summary Get all geomorphologys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geomorphology
   * @secure
   */
  export namespace GeomorphologyControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeomorphologyControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Geomorphology[];
    };
  }

  /**
   * No description
   * @tags geomorphology
   * @name GeomorphologyControllerFindOne
   * @summary Get a geomorphology by id
   * @request GET:/api/v1/geomorphology/{id}
   * @secure
   */
  export namespace GeomorphologyControllerFindOne {
    export type RequestParams = {
      /** GeomorphologyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Geomorphology;
  }

  /**
   * No description
   * @tags geomorphology
   * @name GeomorphologyControllerUpdate
   * @summary Update a geomorphology
   * @request PUT:/api/v1/geomorphology/{id}
   * @secure
   */
  export namespace GeomorphologyControllerUpdate {
    export type RequestParams = {
      /** GeomorphologyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeomorphologyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Geomorphology;
  }

  /**
   * No description
   * @tags geomorphology
   * @name GeomorphologyControllerRemove
   * @summary Delete a geomorphology
   * @request DELETE:/api/v1/geomorphology/{id}
   * @secure
   */
  export namespace GeomorphologyControllerRemove {
    export type RequestParams = {
      /** GeomorphologyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotFfRating
   * @name GeotFfRatingControllerCreate
   * @summary Create a new geotFfRating
   * @request POST:/api/v1/geot-ff-rating
   * @secure
   */
  export namespace GeotFfRatingControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotFfRatingDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotFfRating;
  }

  /**
   * No description
   * @tags geotFfRating
   * @name GeotFfRatingControllerFindAll
   * @summary Get all geotFfRatings with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-ff-rating
   * @secure
   */
  export namespace GeotFfRatingControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotFfRatingControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotFfRating[];
    };
  }

  /**
   * No description
   * @tags geotFfRating
   * @name GeotFfRatingControllerFindOne
   * @summary Get a geotFfRating by id
   * @request GET:/api/v1/geot-ff-rating/{id}
   * @secure
   */
  export namespace GeotFfRatingControllerFindOne {
    export type RequestParams = {
      /** GeotFfRatingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotFfRating;
  }

  /**
   * No description
   * @tags geotFfRating
   * @name GeotFfRatingControllerUpdate
   * @summary Update a geotFfRating
   * @request PUT:/api/v1/geot-ff-rating/{id}
   * @secure
   */
  export namespace GeotFfRatingControllerUpdate {
    export type RequestParams = {
      /** GeotFfRatingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotFfRatingDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotFfRating;
  }

  /**
   * No description
   * @tags geotFfRating
   * @name GeotFfRatingControllerRemove
   * @summary Delete a geotFfRating
   * @request DELETE:/api/v1/geot-ff-rating/{id}
   * @secure
   */
  export namespace GeotFfRatingControllerRemove {
    export type RequestParams = {
      /** GeotFfRatingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotHardness
   * @name GeotHardnessControllerCreate
   * @summary Create a new geotHardness
   * @request POST:/api/v1/geot-hardness
   * @secure
   */
  export namespace GeotHardnessControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotHardnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotHardness;
  }

  /**
   * No description
   * @tags geotHardness
   * @name GeotHardnessControllerFindAll
   * @summary Get all geotHardnesss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-hardness
   * @secure
   */
  export namespace GeotHardnessControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotHardnessControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotHardness[];
    };
  }

  /**
   * No description
   * @tags geotHardness
   * @name GeotHardnessControllerFindOne
   * @summary Get a geotHardness by id
   * @request GET:/api/v1/geot-hardness/{id}
   * @secure
   */
  export namespace GeotHardnessControllerFindOne {
    export type RequestParams = {
      /** GeotHardnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotHardness;
  }

  /**
   * No description
   * @tags geotHardness
   * @name GeotHardnessControllerUpdate
   * @summary Update a geotHardness
   * @request PUT:/api/v1/geot-hardness/{id}
   * @secure
   */
  export namespace GeotHardnessControllerUpdate {
    export type RequestParams = {
      /** GeotHardnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotHardnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotHardness;
  }

  /**
   * No description
   * @tags geotHardness
   * @name GeotHardnessControllerRemove
   * @summary Delete a geotHardness
   * @request DELETE:/api/v1/geot-hardness/{id}
   * @secure
   */
  export namespace GeotHardnessControllerRemove {
    export type RequestParams = {
      /** GeotHardnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotIrsRating
   * @name GeotIrsRatingControllerCreate
   * @summary Create a new geotIrsRating
   * @request POST:/api/v1/geot-irs-rating
   * @secure
   */
  export namespace GeotIrsRatingControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotIrsRatingDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotIrsRating;
  }

  /**
   * No description
   * @tags geotIrsRating
   * @name GeotIrsRatingControllerFindAll
   * @summary Get all geotIrsRatings with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-irs-rating
   * @secure
   */
  export namespace GeotIrsRatingControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotIrsRatingControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotIrsRating[];
    };
  }

  /**
   * No description
   * @tags geotIrsRating
   * @name GeotIrsRatingControllerFindOne
   * @summary Get a geotIrsRating by id
   * @request GET:/api/v1/geot-irs-rating/{id}
   * @secure
   */
  export namespace GeotIrsRatingControllerFindOne {
    export type RequestParams = {
      /** GeotIrsRatingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotIrsRating;
  }

  /**
   * No description
   * @tags geotIrsRating
   * @name GeotIrsRatingControllerUpdate
   * @summary Update a geotIrsRating
   * @request PUT:/api/v1/geot-irs-rating/{id}
   * @secure
   */
  export namespace GeotIrsRatingControllerUpdate {
    export type RequestParams = {
      /** GeotIrsRatingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotIrsRatingDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotIrsRating;
  }

  /**
   * No description
   * @tags geotIrsRating
   * @name GeotIrsRatingControllerRemove
   * @summary Delete a geotIrsRating
   * @request DELETE:/api/v1/geot-irs-rating/{id}
   * @secure
   */
  export namespace GeotIrsRatingControllerRemove {
    export type RequestParams = {
      /** GeotIrsRatingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotJa
   * @name GeotJaControllerCreate
   * @summary Create a new geotJa
   * @request POST:/api/v1/geot-ja
   * @secure
   */
  export namespace GeotJaControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotJaDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJa;
  }

  /**
   * No description
   * @tags geotJa
   * @name GeotJaControllerFindAll
   * @summary Get all geotJas with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-ja
   * @secure
   */
  export namespace GeotJaControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotJaControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotJa[];
    };
  }

  /**
   * No description
   * @tags geotJa
   * @name GeotJaControllerFindOne
   * @summary Get a geotJa by id
   * @request GET:/api/v1/geot-ja/{id}
   * @secure
   */
  export namespace GeotJaControllerFindOne {
    export type RequestParams = {
      /** GeotJaId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJa;
  }

  /**
   * No description
   * @tags geotJa
   * @name GeotJaControllerUpdate
   * @summary Update a geotJa
   * @request PUT:/api/v1/geot-ja/{id}
   * @secure
   */
  export namespace GeotJaControllerUpdate {
    export type RequestParams = {
      /** GeotJaId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotJaDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJa;
  }

  /**
   * No description
   * @tags geotJa
   * @name GeotJaControllerRemove
   * @summary Delete a geotJa
   * @request DELETE:/api/v1/geot-ja/{id}
   * @secure
   */
  export namespace GeotJaControllerRemove {
    export type RequestParams = {
      /** GeotJaId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotJn
   * @name GeotJnControllerCreate
   * @summary Create a new geotJn
   * @request POST:/api/v1/geot-jn
   * @secure
   */
  export namespace GeotJnControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotJnDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJn;
  }

  /**
   * No description
   * @tags geotJn
   * @name GeotJnControllerFindAll
   * @summary Get all geotJns with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-jn
   * @secure
   */
  export namespace GeotJnControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotJnControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotJn[];
    };
  }

  /**
   * No description
   * @tags geotJn
   * @name GeotJnControllerFindOne
   * @summary Get a geotJn by id
   * @request GET:/api/v1/geot-jn/{id}
   * @secure
   */
  export namespace GeotJnControllerFindOne {
    export type RequestParams = {
      /** GeotJnId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJn;
  }

  /**
   * No description
   * @tags geotJn
   * @name GeotJnControllerUpdate
   * @summary Update a geotJn
   * @request PUT:/api/v1/geot-jn/{id}
   * @secure
   */
  export namespace GeotJnControllerUpdate {
    export type RequestParams = {
      /** GeotJnId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotJnDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJn;
  }

  /**
   * No description
   * @tags geotJn
   * @name GeotJnControllerRemove
   * @summary Delete a geotJn
   * @request DELETE:/api/v1/geot-jn/{id}
   * @secure
   */
  export namespace GeotJnControllerRemove {
    export type RequestParams = {
      /** GeotJnId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotJr
   * @name GeotJrControllerCreate
   * @summary Create a new geotJr
   * @request POST:/api/v1/geot-jr
   * @secure
   */
  export namespace GeotJrControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotJrDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJr;
  }

  /**
   * No description
   * @tags geotJr
   * @name GeotJrControllerFindAll
   * @summary Get all geotJrs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-jr
   * @secure
   */
  export namespace GeotJrControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotJrControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotJr[];
    };
  }

  /**
   * No description
   * @tags geotJr
   * @name GeotJrControllerFindOne
   * @summary Get a geotJr by id
   * @request GET:/api/v1/geot-jr/{id}
   * @secure
   */
  export namespace GeotJrControllerFindOne {
    export type RequestParams = {
      /** GeotJrId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJr;
  }

  /**
   * No description
   * @tags geotJr
   * @name GeotJrControllerUpdate
   * @summary Update a geotJr
   * @request PUT:/api/v1/geot-jr/{id}
   * @secure
   */
  export namespace GeotJrControllerUpdate {
    export type RequestParams = {
      /** GeotJrId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotJrDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJr;
  }

  /**
   * No description
   * @tags geotJr
   * @name GeotJrControllerRemove
   * @summary Delete a geotJr
   * @request DELETE:/api/v1/geot-jr/{id}
   * @secure
   */
  export namespace GeotJrControllerRemove {
    export type RequestParams = {
      /** GeotJrId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotJw
   * @name GeotJwControllerCreate
   * @summary Create a new geotJw
   * @request POST:/api/v1/geot-jw
   * @secure
   */
  export namespace GeotJwControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotJwDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJw;
  }

  /**
   * No description
   * @tags geotJw
   * @name GeotJwControllerFindAll
   * @summary Get all geotJws with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-jw
   * @secure
   */
  export namespace GeotJwControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotJwControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotJw[];
    };
  }

  /**
   * No description
   * @tags geotJw
   * @name GeotJwControllerFindOne
   * @summary Get a geotJw by id
   * @request GET:/api/v1/geot-jw/{id}
   * @secure
   */
  export namespace GeotJwControllerFindOne {
    export type RequestParams = {
      /** GeotJwId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJw;
  }

  /**
   * No description
   * @tags geotJw
   * @name GeotJwControllerUpdate
   * @summary Update a geotJw
   * @request PUT:/api/v1/geot-jw/{id}
   * @secure
   */
  export namespace GeotJwControllerUpdate {
    export type RequestParams = {
      /** GeotJwId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotJwDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotJw;
  }

  /**
   * No description
   * @tags geotJw
   * @name GeotJwControllerRemove
   * @summary Delete a geotJw
   * @request DELETE:/api/v1/geot-jw/{id}
   * @secure
   */
  export namespace GeotJwControllerRemove {
    export type RequestParams = {
      /** GeotJwId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotMacroRoughness
   * @name GeotMacroRoughnessControllerCreate
   * @summary Create a new geotMacroRoughness
   * @request POST:/api/v1/geot-macro-roughness
   * @secure
   */
  export namespace GeotMacroRoughnessControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotMacroRoughnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMacroRoughness;
  }

  /**
   * No description
   * @tags geotMacroRoughness
   * @name GeotMacroRoughnessControllerFindAll
   * @summary Get all geotMacroRoughnesss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-macro-roughness
   * @secure
   */
  export namespace GeotMacroRoughnessControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotMacroRoughnessControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotMacroRoughness[];
    };
  }

  /**
   * No description
   * @tags geotMacroRoughness
   * @name GeotMacroRoughnessControllerFindOne
   * @summary Get a geotMacroRoughness by id
   * @request GET:/api/v1/geot-macro-roughness/{id}
   * @secure
   */
  export namespace GeotMacroRoughnessControllerFindOne {
    export type RequestParams = {
      /** GeotMacroRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMacroRoughness;
  }

  /**
   * No description
   * @tags geotMacroRoughness
   * @name GeotMacroRoughnessControllerUpdate
   * @summary Update a geotMacroRoughness
   * @request PUT:/api/v1/geot-macro-roughness/{id}
   * @secure
   */
  export namespace GeotMacroRoughnessControllerUpdate {
    export type RequestParams = {
      /** GeotMacroRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotMacroRoughnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMacroRoughness;
  }

  /**
   * No description
   * @tags geotMacroRoughness
   * @name GeotMacroRoughnessControllerRemove
   * @summary Delete a geotMacroRoughness
   * @request DELETE:/api/v1/geot-macro-roughness/{id}
   * @secure
   */
  export namespace GeotMacroRoughnessControllerRemove {
    export type RequestParams = {
      /** GeotMacroRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotMatrix
   * @name GeotMatrixControllerCreate
   * @summary Create a new geotMatrix
   * @request POST:/api/v1/geot-matrix
   * @secure
   */
  export namespace GeotMatrixControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotMatrixDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMatrix;
  }

  /**
   * No description
   * @tags geotMatrix
   * @name GeotMatrixControllerFindAll
   * @summary Get all geotMatrixs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-matrix
   * @secure
   */
  export namespace GeotMatrixControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotMatrixControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotMatrix[];
    };
  }

  /**
   * No description
   * @tags geotMatrix
   * @name GeotMatrixControllerFindOne
   * @summary Get a geotMatrix by id
   * @request GET:/api/v1/geot-matrix/{id}
   * @secure
   */
  export namespace GeotMatrixControllerFindOne {
    export type RequestParams = {
      /** GeotMatrixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMatrix;
  }

  /**
   * No description
   * @tags geotMatrix
   * @name GeotMatrixControllerUpdate
   * @summary Update a geotMatrix
   * @request PUT:/api/v1/geot-matrix/{id}
   * @secure
   */
  export namespace GeotMatrixControllerUpdate {
    export type RequestParams = {
      /** GeotMatrixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotMatrixDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMatrix;
  }

  /**
   * No description
   * @tags geotMatrix
   * @name GeotMatrixControllerRemove
   * @summary Delete a geotMatrix
   * @request DELETE:/api/v1/geot-matrix/{id}
   * @secure
   */
  export namespace GeotMatrixControllerRemove {
    export type RequestParams = {
      /** GeotMatrixId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotMicroRoughness
   * @name GeotMicroRoughnessControllerCreate
   * @summary Create a new geotMicroRoughness
   * @request POST:/api/v1/geot-micro-roughness
   * @secure
   */
  export namespace GeotMicroRoughnessControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotMicroRoughnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMicroRoughness;
  }

  /**
   * No description
   * @tags geotMicroRoughness
   * @name GeotMicroRoughnessControllerFindAll
   * @summary Get all geotMicroRoughnesss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-micro-roughness
   * @secure
   */
  export namespace GeotMicroRoughnessControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotMicroRoughnessControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotMicroRoughness[];
    };
  }

  /**
   * No description
   * @tags geotMicroRoughness
   * @name GeotMicroRoughnessControllerFindOne
   * @summary Get a geotMicroRoughness by id
   * @request GET:/api/v1/geot-micro-roughness/{id}
   * @secure
   */
  export namespace GeotMicroRoughnessControllerFindOne {
    export type RequestParams = {
      /** GeotMicroRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMicroRoughness;
  }

  /**
   * No description
   * @tags geotMicroRoughness
   * @name GeotMicroRoughnessControllerUpdate
   * @summary Update a geotMicroRoughness
   * @request PUT:/api/v1/geot-micro-roughness/{id}
   * @secure
   */
  export namespace GeotMicroRoughnessControllerUpdate {
    export type RequestParams = {
      /** GeotMicroRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotMicroRoughnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotMicroRoughness;
  }

  /**
   * No description
   * @tags geotMicroRoughness
   * @name GeotMicroRoughnessControllerRemove
   * @summary Delete a geotMicroRoughness
   * @request DELETE:/api/v1/geot-micro-roughness/{id}
   * @secure
   */
  export namespace GeotMicroRoughnessControllerRemove {
    export type RequestParams = {
      /** GeotMicroRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotPersistence
   * @name GeotPersistenceControllerCreate
   * @summary Create a new geotPersistence
   * @request POST:/api/v1/geot-persistence
   * @secure
   */
  export namespace GeotPersistenceControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotPersistenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotPersistence;
  }

  /**
   * No description
   * @tags geotPersistence
   * @name GeotPersistenceControllerFindAll
   * @summary Get all geotPersistences with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-persistence
   * @secure
   */
  export namespace GeotPersistenceControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotPersistenceControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotPersistence[];
    };
  }

  /**
   * No description
   * @tags geotPersistence
   * @name GeotPersistenceControllerFindOne
   * @summary Get a geotPersistence by id
   * @request GET:/api/v1/geot-persistence/{id}
   * @secure
   */
  export namespace GeotPersistenceControllerFindOne {
    export type RequestParams = {
      /** GeotPersistenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotPersistence;
  }

  /**
   * No description
   * @tags geotPersistence
   * @name GeotPersistenceControllerUpdate
   * @summary Update a geotPersistence
   * @request PUT:/api/v1/geot-persistence/{id}
   * @secure
   */
  export namespace GeotPersistenceControllerUpdate {
    export type RequestParams = {
      /** GeotPersistenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotPersistenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotPersistence;
  }

  /**
   * No description
   * @tags geotPersistence
   * @name GeotPersistenceControllerRemove
   * @summary Delete a geotPersistence
   * @request DELETE:/api/v1/geot-persistence/{id}
   * @secure
   */
  export namespace GeotPersistenceControllerRemove {
    export type RequestParams = {
      /** GeotPersistenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotRockMassDomain
   * @name GeotRockMassDomainControllerCreate
   * @summary Create a new geotRockMassDomain
   * @request POST:/api/v1/geot-rock-mass-domain
   * @secure
   */
  export namespace GeotRockMassDomainControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotRockMassDomainDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockMassDomain;
  }

  /**
   * No description
   * @tags geotRockMassDomain
   * @name GeotRockMassDomainControllerFindAll
   * @summary Get all geotRockMassDomains with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-rock-mass-domain
   * @secure
   */
  export namespace GeotRockMassDomainControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotRockMassDomainControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotRockMassDomain[];
    };
  }

  /**
   * No description
   * @tags geotRockMassDomain
   * @name GeotRockMassDomainControllerFindOne
   * @summary Get a geotRockMassDomain by id
   * @request GET:/api/v1/geot-rock-mass-domain/{id}
   * @secure
   */
  export namespace GeotRockMassDomainControllerFindOne {
    export type RequestParams = {
      /** GeotRockMassDomainId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockMassDomain;
  }

  /**
   * No description
   * @tags geotRockMassDomain
   * @name GeotRockMassDomainControllerUpdate
   * @summary Update a geotRockMassDomain
   * @request PUT:/api/v1/geot-rock-mass-domain/{id}
   * @secure
   */
  export namespace GeotRockMassDomainControllerUpdate {
    export type RequestParams = {
      /** GeotRockMassDomainId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotRockMassDomainDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockMassDomain;
  }

  /**
   * No description
   * @tags geotRockMassDomain
   * @name GeotRockMassDomainControllerRemove
   * @summary Delete a geotRockMassDomain
   * @request DELETE:/api/v1/geot-rock-mass-domain/{id}
   * @secure
   */
  export namespace GeotRockMassDomainControllerRemove {
    export type RequestParams = {
      /** GeotRockMassDomainId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotRockStrengthFailureMode
   * @name GeotRockStrengthFailureModeControllerCreate
   * @summary Create a new geotRockStrengthFailureMode
   * @request POST:/api/v1/geot-rock-strength-failure-mode
   * @secure
   */
  export namespace GeotRockStrengthFailureModeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotRockStrengthFailureModeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockStrengthFailureMode;
  }

  /**
   * No description
   * @tags geotRockStrengthFailureMode
   * @name GeotRockStrengthFailureModeControllerFindAll
   * @summary Get all geotRockStrengthFailureModes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-rock-strength-failure-mode
   * @secure
   */
  export namespace GeotRockStrengthFailureModeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotRockStrengthFailureModeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotRockStrengthFailureMode[];
    };
  }

  /**
   * No description
   * @tags geotRockStrengthFailureMode
   * @name GeotRockStrengthFailureModeControllerFindOne
   * @summary Get a geotRockStrengthFailureMode by id
   * @request GET:/api/v1/geot-rock-strength-failure-mode/{id}
   * @secure
   */
  export namespace GeotRockStrengthFailureModeControllerFindOne {
    export type RequestParams = {
      /** GeotRockStrengthFailureModeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockStrengthFailureMode;
  }

  /**
   * No description
   * @tags geotRockStrengthFailureMode
   * @name GeotRockStrengthFailureModeControllerUpdate
   * @summary Update a geotRockStrengthFailureMode
   * @request PUT:/api/v1/geot-rock-strength-failure-mode/{id}
   * @secure
   */
  export namespace GeotRockStrengthFailureModeControllerUpdate {
    export type RequestParams = {
      /** GeotRockStrengthFailureModeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotRockStrengthFailureModeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockStrengthFailureMode;
  }

  /**
   * No description
   * @tags geotRockStrengthFailureMode
   * @name GeotRockStrengthFailureModeControllerRemove
   * @summary Delete a geotRockStrengthFailureMode
   * @request DELETE:/api/v1/geot-rock-strength-failure-mode/{id}
   * @secure
   */
  export namespace GeotRockStrengthFailureModeControllerRemove {
    export type RequestParams = {
      /** GeotRockStrengthFailureModeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotRockStrengthPostTestCondition
   * @name GeotRockStrengthPostTestConditionControllerCreate
   * @summary Create a new geotRockStrengthPostTestCondition
   * @request POST:/api/v1/geot-rock-strength-post-test-condition
   * @secure
   */
  export namespace GeotRockStrengthPostTestConditionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotRockStrengthPostTestConditionDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockStrengthPostTestCondition;
  }

  /**
   * No description
   * @tags geotRockStrengthPostTestCondition
   * @name GeotRockStrengthPostTestConditionControllerFindAll
   * @summary Get all geotRockStrengthPostTestConditions with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-rock-strength-post-test-condition
   * @secure
   */
  export namespace GeotRockStrengthPostTestConditionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotRockStrengthPostTestConditionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotRockStrengthPostTestCondition[];
    };
  }

  /**
   * No description
   * @tags geotRockStrengthPostTestCondition
   * @name GeotRockStrengthPostTestConditionControllerFindOne
   * @summary Get a geotRockStrengthPostTestCondition by id
   * @request GET:/api/v1/geot-rock-strength-post-test-condition/{id}
   * @secure
   */
  export namespace GeotRockStrengthPostTestConditionControllerFindOne {
    export type RequestParams = {
      /** GeotRockStrengthPostTestConditionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockStrengthPostTestCondition;
  }

  /**
   * No description
   * @tags geotRockStrengthPostTestCondition
   * @name GeotRockStrengthPostTestConditionControllerUpdate
   * @summary Update a geotRockStrengthPostTestCondition
   * @request PUT:/api/v1/geot-rock-strength-post-test-condition/{id}
   * @secure
   */
  export namespace GeotRockStrengthPostTestConditionControllerUpdate {
    export type RequestParams = {
      /** GeotRockStrengthPostTestConditionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotRockStrengthPostTestConditionDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockStrengthPostTestCondition;
  }

  /**
   * No description
   * @tags geotRockStrengthPostTestCondition
   * @name GeotRockStrengthPostTestConditionControllerRemove
   * @summary Delete a geotRockStrengthPostTestCondition
   * @request DELETE:/api/v1/geot-rock-strength-post-test-condition/{id}
   * @secure
   */
  export namespace GeotRockStrengthPostTestConditionControllerRemove {
    export type RequestParams = {
      /** GeotRockStrengthPostTestConditionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotRockSupport
   * @name GeotRockSupportControllerCreate
   * @summary Create a new geotRockSupport
   * @request POST:/api/v1/geot-rock-support
   * @secure
   */
  export namespace GeotRockSupportControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotRockSupportDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockSupport;
  }

  /**
   * No description
   * @tags geotRockSupport
   * @name GeotRockSupportControllerFindAll
   * @summary Get all geotRockSupports with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-rock-support
   * @secure
   */
  export namespace GeotRockSupportControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotRockSupportControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotRockSupport[];
    };
  }

  /**
   * No description
   * @tags geotRockSupport
   * @name GeotRockSupportControllerFindOne
   * @summary Get a geotRockSupport by id
   * @request GET:/api/v1/geot-rock-support/{id}
   * @secure
   */
  export namespace GeotRockSupportControllerFindOne {
    export type RequestParams = {
      /** GeotRockSupportId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockSupport;
  }

  /**
   * No description
   * @tags geotRockSupport
   * @name GeotRockSupportControllerUpdate
   * @summary Update a geotRockSupport
   * @request PUT:/api/v1/geot-rock-support/{id}
   * @secure
   */
  export namespace GeotRockSupportControllerUpdate {
    export type RequestParams = {
      /** GeotRockSupportId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotRockSupportDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotRockSupport;
  }

  /**
   * No description
   * @tags geotRockSupport
   * @name GeotRockSupportControllerRemove
   * @summary Delete a geotRockSupport
   * @request DELETE:/api/v1/geot-rock-support/{id}
   * @secure
   */
  export namespace GeotRockSupportControllerRemove {
    export type RequestParams = {
      /** GeotRockSupportId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotSrf
   * @name GeotSrfControllerCreate
   * @summary Create a new geotSrf
   * @request POST:/api/v1/geot-srf
   * @secure
   */
  export namespace GeotSrfControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotSrfDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotSrf;
  }

  /**
   * No description
   * @tags geotSrf
   * @name GeotSrfControllerFindAll
   * @summary Get all geotSrfs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-srf
   * @secure
   */
  export namespace GeotSrfControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotSrfControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotSrf[];
    };
  }

  /**
   * No description
   * @tags geotSrf
   * @name GeotSrfControllerFindOne
   * @summary Get a geotSrf by id
   * @request GET:/api/v1/geot-srf/{id}
   * @secure
   */
  export namespace GeotSrfControllerFindOne {
    export type RequestParams = {
      /** GeotSrfId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotSrf;
  }

  /**
   * No description
   * @tags geotSrf
   * @name GeotSrfControllerUpdate
   * @summary Update a geotSrf
   * @request PUT:/api/v1/geot-srf/{id}
   * @secure
   */
  export namespace GeotSrfControllerUpdate {
    export type RequestParams = {
      /** GeotSrfId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotSrfDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotSrf;
  }

  /**
   * No description
   * @tags geotSrf
   * @name GeotSrfControllerRemove
   * @summary Delete a geotSrf
   * @request DELETE:/api/v1/geot-srf/{id}
   * @secure
   */
  export namespace GeotSrfControllerRemove {
    export type RequestParams = {
      /** GeotSrfId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotStrength
   * @name GeotStrengthControllerCreate
   * @summary Create a new geotStrength
   * @request POST:/api/v1/geot-strength
   * @secure
   */
  export namespace GeotStrengthControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotStrengthDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrength;
  }

  /**
   * No description
   * @tags geotStrength
   * @name GeotStrengthControllerFindAll
   * @summary Get all geotStrengths with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-strength
   * @secure
   */
  export namespace GeotStrengthControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotStrengthControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotStrength[];
    };
  }

  /**
   * No description
   * @tags geotStrength
   * @name GeotStrengthControllerFindOne
   * @summary Get a geotStrength by id
   * @request GET:/api/v1/geot-strength/{id}
   * @secure
   */
  export namespace GeotStrengthControllerFindOne {
    export type RequestParams = {
      /** GeotStrengthId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrength;
  }

  /**
   * No description
   * @tags geotStrength
   * @name GeotStrengthControllerUpdate
   * @summary Update a geotStrength
   * @request PUT:/api/v1/geot-strength/{id}
   * @secure
   */
  export namespace GeotStrengthControllerUpdate {
    export type RequestParams = {
      /** GeotStrengthId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotStrengthDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrength;
  }

  /**
   * No description
   * @tags geotStrength
   * @name GeotStrengthControllerRemove
   * @summary Delete a geotStrength
   * @request DELETE:/api/v1/geot-strength/{id}
   * @secure
   */
  export namespace GeotStrengthControllerRemove {
    export type RequestParams = {
      /** GeotStrengthId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotStrengthFailureMode
   * @name GeotStrengthFailureModeControllerCreate
   * @summary Create a new geotStrengthFailureMode
   * @request POST:/api/v1/geot-strength-failure-mode
   * @secure
   */
  export namespace GeotStrengthFailureModeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotStrengthFailureModeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrengthFailureMode;
  }

  /**
   * No description
   * @tags geotStrengthFailureMode
   * @name GeotStrengthFailureModeControllerFindAll
   * @summary Get all geotStrengthFailureModes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-strength-failure-mode
   * @secure
   */
  export namespace GeotStrengthFailureModeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotStrengthFailureModeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotStrengthFailureMode[];
    };
  }

  /**
   * No description
   * @tags geotStrengthFailureMode
   * @name GeotStrengthFailureModeControllerFindOne
   * @summary Get a geotStrengthFailureMode by id
   * @request GET:/api/v1/geot-strength-failure-mode/{id}
   * @secure
   */
  export namespace GeotStrengthFailureModeControllerFindOne {
    export type RequestParams = {
      /** GeotStrengthFailureModeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrengthFailureMode;
  }

  /**
   * No description
   * @tags geotStrengthFailureMode
   * @name GeotStrengthFailureModeControllerUpdate
   * @summary Update a geotStrengthFailureMode
   * @request PUT:/api/v1/geot-strength-failure-mode/{id}
   * @secure
   */
  export namespace GeotStrengthFailureModeControllerUpdate {
    export type RequestParams = {
      /** GeotStrengthFailureModeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotStrengthFailureModeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrengthFailureMode;
  }

  /**
   * No description
   * @tags geotStrengthFailureMode
   * @name GeotStrengthFailureModeControllerRemove
   * @summary Delete a geotStrengthFailureMode
   * @request DELETE:/api/v1/geot-strength-failure-mode/{id}
   * @secure
   */
  export namespace GeotStrengthFailureModeControllerRemove {
    export type RequestParams = {
      /** GeotStrengthFailureModeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags geotStrengthTestType
   * @name GeotStrengthTestTypeControllerCreate
   * @summary Create a new geotStrengthTestType
   * @request POST:/api/v1/geot-strength-test-type
   * @secure
   */
  export namespace GeotStrengthTestTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGeotStrengthTestTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrengthTestType;
  }

  /**
   * No description
   * @tags geotStrengthTestType
   * @name GeotStrengthTestTypeControllerFindAll
   * @summary Get all geotStrengthTestTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/geot-strength-test-type
   * @secure
   */
  export namespace GeotStrengthTestTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GeotStrengthTestTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GeotStrengthTestType[];
    };
  }

  /**
   * No description
   * @tags geotStrengthTestType
   * @name GeotStrengthTestTypeControllerFindOne
   * @summary Get a geotStrengthTestType by id
   * @request GET:/api/v1/geot-strength-test-type/{id}
   * @secure
   */
  export namespace GeotStrengthTestTypeControllerFindOne {
    export type RequestParams = {
      /** GeotStrengthTestTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrengthTestType;
  }

  /**
   * No description
   * @tags geotStrengthTestType
   * @name GeotStrengthTestTypeControllerUpdate
   * @summary Update a geotStrengthTestType
   * @request PUT:/api/v1/geot-strength-test-type/{id}
   * @secure
   */
  export namespace GeotStrengthTestTypeControllerUpdate {
    export type RequestParams = {
      /** GeotStrengthTestTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGeotStrengthTestTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GeotStrengthTestType;
  }

  /**
   * No description
   * @tags geotStrengthTestType
   * @name GeotStrengthTestTypeControllerRemove
   * @summary Delete a geotStrengthTestType
   * @request DELETE:/api/v1/geot-strength-test-type/{id}
   * @secure
   */
  export namespace GeotStrengthTestTypeControllerRemove {
    export type RequestParams = {
      /** GeotStrengthTestTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags glvc
   * @name GlvcControllerCreate
   * @summary Create a new glvc
   * @request POST:/api/v1/glvc
   * @secure
   */
  export namespace GlvcControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGlvcDto;
    export type RequestHeaders = {};
    export type ResponseBody = Glvc;
  }

  /**
   * No description
   * @tags glvc
   * @name GlvcControllerFindAll
   * @summary Get all glvcs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/glvc
   * @secure
   */
  export namespace GlvcControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GlvcControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Glvc[];
    };
  }

  /**
   * No description
   * @tags glvc
   * @name GlvcControllerFindOne
   * @summary Get a glvc by id
   * @request GET:/api/v1/glvc/{id}
   * @secure
   */
  export namespace GlvcControllerFindOne {
    export type RequestParams = {
      /** GlvcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Glvc;
  }

  /**
   * No description
   * @tags glvc
   * @name GlvcControllerUpdate
   * @summary Update a glvc
   * @request PUT:/api/v1/glvc/{id}
   * @secure
   */
  export namespace GlvcControllerUpdate {
    export type RequestParams = {
      /** GlvcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGlvcDto;
    export type RequestHeaders = {};
    export type ResponseBody = Glvc;
  }

  /**
   * No description
   * @tags glvc
   * @name GlvcControllerRemove
   * @summary Delete a glvc
   * @request DELETE:/api/v1/glvc/{id}
   * @secure
   */
  export namespace GlvcControllerRemove {
    export type RequestParams = {
      /** GlvcId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags glvc3TSource
   * @name Glvc3TSourceControllerCreate
   * @summary Create a new glvc3TSource
   * @request POST:/api/v1/glvc3-t-source
   * @secure
   */
  export namespace Glvc3TSourceControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGlvc3TSourceDto;
    export type RequestHeaders = {};
    export type ResponseBody = Glvc3TSource;
  }

  /**
   * No description
   * @tags glvc3TSource
   * @name Glvc3TSourceControllerFindAll
   * @summary Get all glvc3TSources with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/glvc3-t-source
   * @secure
   */
  export namespace Glvc3TSourceControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: Glvc3TSourceControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Glvc3TSource[];
    };
  }

  /**
   * No description
   * @tags glvc3TSource
   * @name Glvc3TSourceControllerFindOne
   * @summary Get a glvc3TSource by id
   * @request GET:/api/v1/glvc3-t-source/{id}
   * @secure
   */
  export namespace Glvc3TSourceControllerFindOne {
    export type RequestParams = {
      /** Glvc3TSourceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Glvc3TSource;
  }

  /**
   * No description
   * @tags glvc3TSource
   * @name Glvc3TSourceControllerUpdate
   * @summary Update a glvc3TSource
   * @request PUT:/api/v1/glvc3-t-source/{id}
   * @secure
   */
  export namespace Glvc3TSourceControllerUpdate {
    export type RequestParams = {
      /** Glvc3TSourceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGlvc3TSourceDto;
    export type RequestHeaders = {};
    export type ResponseBody = Glvc3TSource;
  }

  /**
   * No description
   * @tags glvc3TSource
   * @name Glvc3TSourceControllerRemove
   * @summary Delete a glvc3TSource
   * @request DELETE:/api/v1/glvc3-t-source/{id}
   * @secure
   */
  export namespace Glvc3TSourceControllerRemove {
    export type RequestParams = {
      /** Glvc3TSourceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags grid
   * @name GridControllerCreate
   * @summary Create a new grid
   * @request POST:/api/v1/grid
   * @secure
   */
  export namespace GridControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGridDto;
    export type RequestHeaders = {};
    export type ResponseBody = Grid;
  }

  /**
   * No description
   * @tags grid
   * @name GridControllerFindAll
   * @summary Get all grids with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/grid
   * @secure
   */
  export namespace GridControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GridControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Grid[];
    };
  }

  /**
   * No description
   * @tags grid
   * @name GridControllerFindOne
   * @summary Get a grid by id
   * @request GET:/api/v1/grid/{id}
   * @secure
   */
  export namespace GridControllerFindOne {
    export type RequestParams = {
      /** GridId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Grid;
  }

  /**
   * No description
   * @tags grid
   * @name GridControllerUpdate
   * @summary Update a grid
   * @request PUT:/api/v1/grid/{id}
   * @secure
   */
  export namespace GridControllerUpdate {
    export type RequestParams = {
      /** GridId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGridDto;
    export type RequestHeaders = {};
    export type ResponseBody = Grid;
  }

  /**
   * No description
   * @tags grid
   * @name GridControllerRemove
   * @summary Delete a grid
   * @request DELETE:/api/v1/grid/{id}
   * @secure
   */
  export namespace GridControllerRemove {
    export type RequestParams = {
      /** GridId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags groundWaterIndication
   * @name GroundWaterIndicationControllerCreate
   * @summary Create a new groundWaterIndication
   * @request POST:/api/v1/ground-water-indication
   * @secure
   */
  export namespace GroundWaterIndicationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGroundWaterIndicationDto;
    export type RequestHeaders = {};
    export type ResponseBody = GroundWaterIndication;
  }

  /**
   * No description
   * @tags groundWaterIndication
   * @name GroundWaterIndicationControllerFindAll
   * @summary Get all groundWaterIndications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/ground-water-indication
   * @secure
   */
  export namespace GroundWaterIndicationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GroundWaterIndicationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GroundWaterIndication[];
    };
  }

  /**
   * No description
   * @tags groundWaterIndication
   * @name GroundWaterIndicationControllerFindOne
   * @summary Get a groundWaterIndication by id
   * @request GET:/api/v1/ground-water-indication/{id}
   * @secure
   */
  export namespace GroundWaterIndicationControllerFindOne {
    export type RequestParams = {
      /** GroundWaterIndicationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GroundWaterIndication;
  }

  /**
   * No description
   * @tags groundWaterIndication
   * @name GroundWaterIndicationControllerUpdate
   * @summary Update a groundWaterIndication
   * @request PUT:/api/v1/ground-water-indication/{id}
   * @secure
   */
  export namespace GroundWaterIndicationControllerUpdate {
    export type RequestParams = {
      /** GroundWaterIndicationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGroundWaterIndicationDto;
    export type RequestHeaders = {};
    export type ResponseBody = GroundWaterIndication;
  }

  /**
   * No description
   * @tags groundWaterIndication
   * @name GroundWaterIndicationControllerRemove
   * @summary Delete a groundWaterIndication
   * @request DELETE:/api/v1/ground-water-indication/{id}
   * @secure
   */
  export namespace GroundWaterIndicationControllerRemove {
    export type RequestParams = {
      /** GroundWaterIndicationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags groutType
   * @name GroutTypeControllerCreate
   * @summary Create a new groutType
   * @request POST:/api/v1/grout-type
   * @secure
   */
  export namespace GroutTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateGroutTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GroutType;
  }

  /**
   * No description
   * @tags groutType
   * @name GroutTypeControllerFindAll
   * @summary Get all groutTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/grout-type
   * @secure
   */
  export namespace GroutTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: GroutTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: GroutType[];
    };
  }

  /**
   * No description
   * @tags groutType
   * @name GroutTypeControllerFindOne
   * @summary Get a groutType by id
   * @request GET:/api/v1/grout-type/{id}
   * @secure
   */
  export namespace GroutTypeControllerFindOne {
    export type RequestParams = {
      /** GroutTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GroutType;
  }

  /**
   * No description
   * @tags groutType
   * @name GroutTypeControllerUpdate
   * @summary Update a groutType
   * @request PUT:/api/v1/grout-type/{id}
   * @secure
   */
  export namespace GroutTypeControllerUpdate {
    export type RequestParams = {
      /** GroutTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateGroutTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = GroutType;
  }

  /**
   * No description
   * @tags groutType
   * @name GroutTypeControllerRemove
   * @summary Delete a groutType
   * @request DELETE:/api/v1/grout-type/{id}
   * @secure
   */
  export namespace GroutTypeControllerRemove {
    export type RequestParams = {
      /** GroutTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags holeDiameter
   * @name HoleDiameterControllerCreate
   * @summary Create a new holeDiameter
   * @request POST:/api/v1/hole-diameter
   * @secure
   */
  export namespace HoleDiameterControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHoleDiameterDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleDiameter;
  }

  /**
   * No description
   * @tags holeDiameter
   * @name HoleDiameterControllerFindAll
   * @summary Get all holeDiameters with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole-diameter
   * @secure
   */
  export namespace HoleDiameterControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HoleDiameterControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: HoleDiameter[];
    };
  }

  /**
   * No description
   * @tags holeDiameter
   * @name HoleDiameterControllerFindOne
   * @summary Get a holeDiameter by id
   * @request GET:/api/v1/hole-diameter/{id}
   * @secure
   */
  export namespace HoleDiameterControllerFindOne {
    export type RequestParams = {
      /** HoleDiameterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = HoleDiameter;
  }

  /**
   * No description
   * @tags holeDiameter
   * @name HoleDiameterControllerUpdate
   * @summary Update a holeDiameter
   * @request PUT:/api/v1/hole-diameter/{id}
   * @secure
   */
  export namespace HoleDiameterControllerUpdate {
    export type RequestParams = {
      /** HoleDiameterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHoleDiameterDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleDiameter;
  }

  /**
   * No description
   * @tags holeDiameter
   * @name HoleDiameterControllerRemove
   * @summary Delete a holeDiameter
   * @request DELETE:/api/v1/hole-diameter/{id}
   * @secure
   */
  export namespace HoleDiameterControllerRemove {
    export type RequestParams = {
      /** HoleDiameterId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags holePurpose
   * @name HolePurposeControllerCreate
   * @summary Create a new holePurpose
   * @request POST:/api/v1/hole-purpose
   * @secure
   */
  export namespace HolePurposeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHolePurposeDto;
    export type RequestHeaders = {};
    export type ResponseBody = HolePurpose;
  }

  /**
   * No description
   * @tags holePurpose
   * @name HolePurposeControllerFindAll
   * @summary Get all holePurposes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole-purpose
   * @secure
   */
  export namespace HolePurposeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HolePurposeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: HolePurpose[];
    };
  }

  /**
   * No description
   * @tags holePurpose
   * @name HolePurposeControllerFindOne
   * @summary Get a holePurpose by id
   * @request GET:/api/v1/hole-purpose/{id}
   * @secure
   */
  export namespace HolePurposeControllerFindOne {
    export type RequestParams = {
      /** HolePurposeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = HolePurpose;
  }

  /**
   * No description
   * @tags holePurpose
   * @name HolePurposeControllerUpdate
   * @summary Update a holePurpose
   * @request PUT:/api/v1/hole-purpose/{id}
   * @secure
   */
  export namespace HolePurposeControllerUpdate {
    export type RequestParams = {
      /** HolePurposeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHolePurposeDto;
    export type RequestHeaders = {};
    export type ResponseBody = HolePurpose;
  }

  /**
   * No description
   * @tags holePurpose
   * @name HolePurposeControllerRemove
   * @summary Delete a holePurpose
   * @request DELETE:/api/v1/hole-purpose/{id}
   * @secure
   */
  export namespace HolePurposeControllerRemove {
    export type RequestParams = {
      /** HolePurposeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags holePurposeDetail
   * @name HolePurposeDetailControllerCreate
   * @summary Create a new holePurposeDetail
   * @request POST:/api/v1/hole-purpose-detail
   * @secure
   */
  export namespace HolePurposeDetailControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHolePurposeDetailDto;
    export type RequestHeaders = {};
    export type ResponseBody = HolePurposeDetail;
  }

  /**
   * No description
   * @tags holePurposeDetail
   * @name HolePurposeDetailControllerFindAll
   * @summary Get all holePurposeDetails with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole-purpose-detail
   * @secure
   */
  export namespace HolePurposeDetailControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HolePurposeDetailControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: HolePurposeDetail[];
    };
  }

  /**
   * No description
   * @tags holePurposeDetail
   * @name HolePurposeDetailControllerFindOne
   * @summary Get a holePurposeDetail by id
   * @request GET:/api/v1/hole-purpose-detail/{id}
   * @secure
   */
  export namespace HolePurposeDetailControllerFindOne {
    export type RequestParams = {
      /** HolePurposeDetailId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = HolePurposeDetail;
  }

  /**
   * No description
   * @tags holePurposeDetail
   * @name HolePurposeDetailControllerUpdate
   * @summary Update a holePurposeDetail
   * @request PUT:/api/v1/hole-purpose-detail/{id}
   * @secure
   */
  export namespace HolePurposeDetailControllerUpdate {
    export type RequestParams = {
      /** HolePurposeDetailId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHolePurposeDetailDto;
    export type RequestHeaders = {};
    export type ResponseBody = HolePurposeDetail;
  }

  /**
   * No description
   * @tags holePurposeDetail
   * @name HolePurposeDetailControllerRemove
   * @summary Delete a holePurposeDetail
   * @request DELETE:/api/v1/hole-purpose-detail/{id}
   * @secure
   */
  export namespace HolePurposeDetailControllerRemove {
    export type RequestParams = {
      /** HolePurposeDetailId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags holeStatus
   * @name HoleStatusControllerCreate
   * @summary Create a new holeStatus
   * @request POST:/api/v1/hole-status
   * @secure
   */
  export namespace HoleStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHoleStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleStatus;
  }

  /**
   * No description
   * @tags holeStatus
   * @name HoleStatusControllerFindAll
   * @summary Get all holeStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole-status
   * @secure
   */
  export namespace HoleStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HoleStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: HoleStatus[];
    };
  }

  /**
   * No description
   * @tags holeStatus
   * @name HoleStatusControllerFindOne
   * @summary Get a holeStatus by id
   * @request GET:/api/v1/hole-status/{id}
   * @secure
   */
  export namespace HoleStatusControllerFindOne {
    export type RequestParams = {
      /** HoleStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = HoleStatus;
  }

  /**
   * No description
   * @tags holeStatus
   * @name HoleStatusControllerUpdate
   * @summary Update a holeStatus
   * @request PUT:/api/v1/hole-status/{id}
   * @secure
   */
  export namespace HoleStatusControllerUpdate {
    export type RequestParams = {
      /** HoleStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHoleStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleStatus;
  }

  /**
   * No description
   * @tags holeStatus
   * @name HoleStatusControllerRemove
   * @summary Delete a holeStatus
   * @request DELETE:/api/v1/hole-status/{id}
   * @secure
   */
  export namespace HoleStatusControllerRemove {
    export type RequestParams = {
      /** HoleStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags holeType
   * @name HoleTypeControllerCreate
   * @summary Create a new holeType
   * @request POST:/api/v1/hole-type
   * @secure
   */
  export namespace HoleTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateHoleTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleType;
  }

  /**
   * No description
   * @tags holeType
   * @name HoleTypeControllerFindAll
   * @summary Get all holeTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/hole-type
   * @secure
   */
  export namespace HoleTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: HoleTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: HoleType[];
    };
  }

  /**
   * No description
   * @tags holeType
   * @name HoleTypeControllerFindOne
   * @summary Get a holeType by id
   * @request GET:/api/v1/hole-type/{id}
   * @secure
   */
  export namespace HoleTypeControllerFindOne {
    export type RequestParams = {
      /** HoleTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = HoleType;
  }

  /**
   * No description
   * @tags holeType
   * @name HoleTypeControllerUpdate
   * @summary Update a holeType
   * @request PUT:/api/v1/hole-type/{id}
   * @secure
   */
  export namespace HoleTypeControllerUpdate {
    export type RequestParams = {
      /** HoleTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateHoleTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = HoleType;
  }

  /**
   * No description
   * @tags holeType
   * @name HoleTypeControllerRemove
   * @summary Delete a holeType
   * @request DELETE:/api/v1/hole-type/{id}
   * @secure
   */
  export namespace HoleTypeControllerRemove {
    export type RequestParams = {
      /** HoleTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags incidentAction
   * @name IncidentActionControllerCreate
   * @summary Create a new incidentAction
   * @request POST:/api/v1/incident-action
   * @secure
   */
  export namespace IncidentActionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateIncidentActionDto;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentAction;
  }

  /**
   * No description
   * @tags incidentAction
   * @name IncidentActionControllerFindAll
   * @summary Get all incidentActions with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/incident-action
   * @secure
   */
  export namespace IncidentActionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: IncidentActionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: IncidentAction[];
    };
  }

  /**
   * No description
   * @tags incidentAction
   * @name IncidentActionControllerFindOne
   * @summary Get a incidentAction by id
   * @request GET:/api/v1/incident-action/{id}
   * @secure
   */
  export namespace IncidentActionControllerFindOne {
    export type RequestParams = {
      /** IncidentActionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentAction;
  }

  /**
   * No description
   * @tags incidentAction
   * @name IncidentActionControllerUpdate
   * @summary Update a incidentAction
   * @request PUT:/api/v1/incident-action/{id}
   * @secure
   */
  export namespace IncidentActionControllerUpdate {
    export type RequestParams = {
      /** IncidentActionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateIncidentActionDto;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentAction;
  }

  /**
   * No description
   * @tags incidentAction
   * @name IncidentActionControllerRemove
   * @summary Delete a incidentAction
   * @request DELETE:/api/v1/incident-action/{id}
   * @secure
   */
  export namespace IncidentActionControllerRemove {
    export type RequestParams = {
      /** IncidentActionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags incidentSeverity
   * @name IncidentSeverityControllerCreate
   * @summary Create a new incidentSeverity
   * @request POST:/api/v1/incident-severity
   * @secure
   */
  export namespace IncidentSeverityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateIncidentSeverityDto;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentSeverity;
  }

  /**
   * No description
   * @tags incidentSeverity
   * @name IncidentSeverityControllerFindAll
   * @summary Get all incidentSeveritys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/incident-severity
   * @secure
   */
  export namespace IncidentSeverityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: IncidentSeverityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: IncidentSeverity[];
    };
  }

  /**
   * No description
   * @tags incidentSeverity
   * @name IncidentSeverityControllerFindOne
   * @summary Get a incidentSeverity by id
   * @request GET:/api/v1/incident-severity/{id}
   * @secure
   */
  export namespace IncidentSeverityControllerFindOne {
    export type RequestParams = {
      /** IncidentSeverityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentSeverity;
  }

  /**
   * No description
   * @tags incidentSeverity
   * @name IncidentSeverityControllerUpdate
   * @summary Update a incidentSeverity
   * @request PUT:/api/v1/incident-severity/{id}
   * @secure
   */
  export namespace IncidentSeverityControllerUpdate {
    export type RequestParams = {
      /** IncidentSeverityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateIncidentSeverityDto;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentSeverity;
  }

  /**
   * No description
   * @tags incidentSeverity
   * @name IncidentSeverityControllerRemove
   * @summary Delete a incidentSeverity
   * @request DELETE:/api/v1/incident-severity/{id}
   * @secure
   */
  export namespace IncidentSeverityControllerRemove {
    export type RequestParams = {
      /** IncidentSeverityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags incidentType
   * @name IncidentTypeControllerCreate
   * @summary Create a new incidentType
   * @request POST:/api/v1/incident-type
   * @secure
   */
  export namespace IncidentTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateIncidentTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentType;
  }

  /**
   * No description
   * @tags incidentType
   * @name IncidentTypeControllerFindAll
   * @summary Get all incidentTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/incident-type
   * @secure
   */
  export namespace IncidentTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: IncidentTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: IncidentType[];
    };
  }

  /**
   * No description
   * @tags incidentType
   * @name IncidentTypeControllerFindOne
   * @summary Get a incidentType by id
   * @request GET:/api/v1/incident-type/{id}
   * @secure
   */
  export namespace IncidentTypeControllerFindOne {
    export type RequestParams = {
      /** IncidentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentType;
  }

  /**
   * No description
   * @tags incidentType
   * @name IncidentTypeControllerUpdate
   * @summary Update a incidentType
   * @request PUT:/api/v1/incident-type/{id}
   * @secure
   */
  export namespace IncidentTypeControllerUpdate {
    export type RequestParams = {
      /** IncidentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateIncidentTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = IncidentType;
  }

  /**
   * No description
   * @tags incidentType
   * @name IncidentTypeControllerRemove
   * @summary Delete a incidentType
   * @request DELETE:/api/v1/incident-type/{id}
   * @secure
   */
  export namespace IncidentTypeControllerRemove {
    export type RequestParams = {
      /** IncidentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags instrument
   * @name InstrumentControllerCreate
   * @summary Create a new instrument
   * @request POST:/api/v1/instrument
   * @secure
   */
  export namespace InstrumentControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateInstrumentDto;
    export type RequestHeaders = {};
    export type ResponseBody = Instrument;
  }

  /**
   * No description
   * @tags instrument
   * @name InstrumentControllerFindAll
   * @summary Get all instruments with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/instrument
   * @secure
   */
  export namespace InstrumentControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: InstrumentControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Instrument[];
    };
  }

  /**
   * No description
   * @tags instrument
   * @name InstrumentControllerFindOne
   * @summary Get a instrument by id
   * @request GET:/api/v1/instrument/{id}
   * @secure
   */
  export namespace InstrumentControllerFindOne {
    export type RequestParams = {
      /** InstrumentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Instrument;
  }

  /**
   * No description
   * @tags instrument
   * @name InstrumentControllerUpdate
   * @summary Update a instrument
   * @request PUT:/api/v1/instrument/{id}
   * @secure
   */
  export namespace InstrumentControllerUpdate {
    export type RequestParams = {
      /** InstrumentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateInstrumentDto;
    export type RequestHeaders = {};
    export type ResponseBody = Instrument;
  }

  /**
   * No description
   * @tags instrument
   * @name InstrumentControllerRemove
   * @summary Delete a instrument
   * @request DELETE:/api/v1/instrument/{id}
   * @secure
   */
  export namespace InstrumentControllerRemove {
    export type RequestParams = {
      /** InstrumentId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags instrumentType
   * @name InstrumentTypeControllerCreate
   * @summary Create a new instrumentType
   * @request POST:/api/v1/instrument-type
   * @secure
   */
  export namespace InstrumentTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateInstrumentTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = InstrumentType;
  }

  /**
   * No description
   * @tags instrumentType
   * @name InstrumentTypeControllerFindAll
   * @summary Get all instrumentTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/instrument-type
   * @secure
   */
  export namespace InstrumentTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: InstrumentTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: InstrumentType[];
    };
  }

  /**
   * No description
   * @tags instrumentType
   * @name InstrumentTypeControllerFindOne
   * @summary Get a instrumentType by id
   * @request GET:/api/v1/instrument-type/{id}
   * @secure
   */
  export namespace InstrumentTypeControllerFindOne {
    export type RequestParams = {
      /** InstrumentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = InstrumentType;
  }

  /**
   * No description
   * @tags instrumentType
   * @name InstrumentTypeControllerUpdate
   * @summary Update a instrumentType
   * @request PUT:/api/v1/instrument-type/{id}
   * @secure
   */
  export namespace InstrumentTypeControllerUpdate {
    export type RequestParams = {
      /** InstrumentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateInstrumentTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = InstrumentType;
  }

  /**
   * No description
   * @tags instrumentType
   * @name InstrumentTypeControllerRemove
   * @summary Delete a instrumentType
   * @request DELETE:/api/v1/instrument-type/{id}
   * @secure
   */
  export namespace InstrumentTypeControllerRemove {
    export type RequestParams = {
      /** InstrumentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags intactRockStrength
   * @name IntactRockStrengthControllerCreate
   * @summary Create a new intactRockStrength
   * @request POST:/api/v1/intact-rock-strength
   * @secure
   */
  export namespace IntactRockStrengthControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateIntactRockStrengthDto;
    export type RequestHeaders = {};
    export type ResponseBody = IntactRockStrength;
  }

  /**
   * No description
   * @tags intactRockStrength
   * @name IntactRockStrengthControllerFindAll
   * @summary Get all intactRockStrengths with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/intact-rock-strength
   * @secure
   */
  export namespace IntactRockStrengthControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: IntactRockStrengthControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: IntactRockStrength[];
    };
  }

  /**
   * No description
   * @tags intactRockStrength
   * @name IntactRockStrengthControllerFindOne
   * @summary Get a intactRockStrength by id
   * @request GET:/api/v1/intact-rock-strength/{id}
   * @secure
   */
  export namespace IntactRockStrengthControllerFindOne {
    export type RequestParams = {
      /** IntactRockStrengthId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = IntactRockStrength;
  }

  /**
   * No description
   * @tags intactRockStrength
   * @name IntactRockStrengthControllerUpdate
   * @summary Update a intactRockStrength
   * @request PUT:/api/v1/intact-rock-strength/{id}
   * @secure
   */
  export namespace IntactRockStrengthControllerUpdate {
    export type RequestParams = {
      /** IntactRockStrengthId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateIntactRockStrengthDto;
    export type RequestHeaders = {};
    export type ResponseBody = IntactRockStrength;
  }

  /**
   * No description
   * @tags intactRockStrength
   * @name IntactRockStrengthControllerRemove
   * @summary Delete a intactRockStrength
   * @request DELETE:/api/v1/intact-rock-strength/{id}
   * @secure
   */
  export namespace IntactRockStrengthControllerRemove {
    export type RequestParams = {
      /** IntactRockStrengthId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags intensity
   * @name IntensityControllerCreate
   * @summary Create a new intensity
   * @request POST:/api/v1/intensity
   * @secure
   */
  export namespace IntensityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateIntensityDto;
    export type RequestHeaders = {};
    export type ResponseBody = Intensity;
  }

  /**
   * No description
   * @tags intensity
   * @name IntensityControllerFindAll
   * @summary Get all intensitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/intensity
   * @secure
   */
  export namespace IntensityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: IntensityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Intensity[];
    };
  }

  /**
   * No description
   * @tags intensity
   * @name IntensityControllerFindOne
   * @summary Get a intensity by id
   * @request GET:/api/v1/intensity/{id}
   * @secure
   */
  export namespace IntensityControllerFindOne {
    export type RequestParams = {
      /** IntensityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Intensity;
  }

  /**
   * No description
   * @tags intensity
   * @name IntensityControllerUpdate
   * @summary Update a intensity
   * @request PUT:/api/v1/intensity/{id}
   * @secure
   */
  export namespace IntensityControllerUpdate {
    export type RequestParams = {
      /** IntensityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateIntensityDto;
    export type RequestHeaders = {};
    export type ResponseBody = Intensity;
  }

  /**
   * No description
   * @tags intensity
   * @name IntensityControllerRemove
   * @summary Delete a intensity
   * @request DELETE:/api/v1/intensity/{id}
   * @secure
   */
  export namespace IntensityControllerRemove {
    export type RequestParams = {
      /** IntensityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags kinematicIndicator
   * @name KinematicIndicatorControllerCreate
   * @summary Create a new kinematicIndicator
   * @request POST:/api/v1/kinematic-indicator
   * @secure
   */
  export namespace KinematicIndicatorControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateKinematicIndicatorDto;
    export type RequestHeaders = {};
    export type ResponseBody = KinematicIndicator;
  }

  /**
   * No description
   * @tags kinematicIndicator
   * @name KinematicIndicatorControllerFindAll
   * @summary Get all kinematicIndicators with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/kinematic-indicator
   * @secure
   */
  export namespace KinematicIndicatorControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: KinematicIndicatorControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: KinematicIndicator[];
    };
  }

  /**
   * No description
   * @tags kinematicIndicator
   * @name KinematicIndicatorControllerFindOne
   * @summary Get a kinematicIndicator by id
   * @request GET:/api/v1/kinematic-indicator/{id}
   * @secure
   */
  export namespace KinematicIndicatorControllerFindOne {
    export type RequestParams = {
      /** KinematicIndicatorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = KinematicIndicator;
  }

  /**
   * No description
   * @tags kinematicIndicator
   * @name KinematicIndicatorControllerUpdate
   * @summary Update a kinematicIndicator
   * @request PUT:/api/v1/kinematic-indicator/{id}
   * @secure
   */
  export namespace KinematicIndicatorControllerUpdate {
    export type RequestParams = {
      /** KinematicIndicatorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateKinematicIndicatorDto;
    export type RequestHeaders = {};
    export type ResponseBody = KinematicIndicator;
  }

  /**
   * No description
   * @tags kinematicIndicator
   * @name KinematicIndicatorControllerRemove
   * @summary Delete a kinematicIndicator
   * @request DELETE:/api/v1/kinematic-indicator/{id}
   * @secure
   */
  export namespace KinematicIndicatorControllerRemove {
    export type RequestParams = {
      /** KinematicIndicatorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags leaseStatus
   * @name LeaseStatusControllerCreate
   * @summary Create a new leaseStatus
   * @request POST:/api/v1/lease-status
   * @secure
   */
  export namespace LeaseStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLeaseStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = LeaseStatus;
  }

  /**
   * No description
   * @tags leaseStatus
   * @name LeaseStatusControllerFindAll
   * @summary Get all leaseStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lease-status
   * @secure
   */
  export namespace LeaseStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LeaseStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LeaseStatus[];
    };
  }

  /**
   * No description
   * @tags leaseStatus
   * @name LeaseStatusControllerFindOne
   * @summary Get a leaseStatus by id
   * @request GET:/api/v1/lease-status/{id}
   * @secure
   */
  export namespace LeaseStatusControllerFindOne {
    export type RequestParams = {
      /** LeaseStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LeaseStatus;
  }

  /**
   * No description
   * @tags leaseStatus
   * @name LeaseStatusControllerUpdate
   * @summary Update a leaseStatus
   * @request PUT:/api/v1/lease-status/{id}
   * @secure
   */
  export namespace LeaseStatusControllerUpdate {
    export type RequestParams = {
      /** LeaseStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLeaseStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = LeaseStatus;
  }

  /**
   * No description
   * @tags leaseStatus
   * @name LeaseStatusControllerRemove
   * @summary Delete a leaseStatus
   * @request DELETE:/api/v1/lease-status/{id}
   * @secure
   */
  export namespace LeaseStatusControllerRemove {
    export type RequestParams = {
      /** LeaseStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lineamentType
   * @name LineamentTypeControllerCreate
   * @summary Create a new lineamentType
   * @request POST:/api/v1/lineament-type
   * @secure
   */
  export namespace LineamentTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLineamentTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LineamentType;
  }

  /**
   * No description
   * @tags lineamentType
   * @name LineamentTypeControllerFindAll
   * @summary Get all lineamentTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lineament-type
   * @secure
   */
  export namespace LineamentTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LineamentTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LineamentType[];
    };
  }

  /**
   * No description
   * @tags lineamentType
   * @name LineamentTypeControllerFindOne
   * @summary Get a lineamentType by id
   * @request GET:/api/v1/lineament-type/{id}
   * @secure
   */
  export namespace LineamentTypeControllerFindOne {
    export type RequestParams = {
      /** LineamentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LineamentType;
  }

  /**
   * No description
   * @tags lineamentType
   * @name LineamentTypeControllerUpdate
   * @summary Update a lineamentType
   * @request PUT:/api/v1/lineament-type/{id}
   * @secure
   */
  export namespace LineamentTypeControllerUpdate {
    export type RequestParams = {
      /** LineamentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLineamentTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LineamentType;
  }

  /**
   * No description
   * @tags lineamentType
   * @name LineamentTypeControllerRemove
   * @summary Delete a lineamentType
   * @request DELETE:/api/v1/lineament-type/{id}
   * @secure
   */
  export namespace LineamentTypeControllerRemove {
    export type RequestParams = {
      /** LineamentTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lithGrainsize
   * @name LithGrainsizeControllerCreate
   * @summary Create a new lithGrainsize
   * @request POST:/api/v1/lith-grainsize
   * @secure
   */
  export namespace LithGrainsizeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLithGrainsizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LithGrainsize;
  }

  /**
   * No description
   * @tags lithGrainsize
   * @name LithGrainsizeControllerFindAll
   * @summary Get all lithGrainsizes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lith-grainsize
   * @secure
   */
  export namespace LithGrainsizeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LithGrainsizeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LithGrainsize[];
    };
  }

  /**
   * No description
   * @tags lithGrainsize
   * @name LithGrainsizeControllerFindOne
   * @summary Get a lithGrainsize by id
   * @request GET:/api/v1/lith-grainsize/{id}
   * @secure
   */
  export namespace LithGrainsizeControllerFindOne {
    export type RequestParams = {
      /** LithGrainsizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LithGrainsize;
  }

  /**
   * No description
   * @tags lithGrainsize
   * @name LithGrainsizeControllerUpdate
   * @summary Update a lithGrainsize
   * @request PUT:/api/v1/lith-grainsize/{id}
   * @secure
   */
  export namespace LithGrainsizeControllerUpdate {
    export type RequestParams = {
      /** LithGrainsizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLithGrainsizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LithGrainsize;
  }

  /**
   * No description
   * @tags lithGrainsize
   * @name LithGrainsizeControllerRemove
   * @summary Delete a lithGrainsize
   * @request DELETE:/api/v1/lith-grainsize/{id}
   * @secure
   */
  export namespace LithGrainsizeControllerRemove {
    export type RequestParams = {
      /** LithGrainsizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lithology
   * @name LithologyControllerCreate
   * @summary Create a new lithology
   * @request POST:/api/v1/lithology
   * @secure
   */
  export namespace LithologyControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLithologyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Lithology;
  }

  /**
   * No description
   * @tags lithology
   * @name LithologyControllerFindAll
   * @summary Get all lithologys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lithology
   * @secure
   */
  export namespace LithologyControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LithologyControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Lithology[];
    };
  }

  /**
   * No description
   * @tags lithology
   * @name LithologyControllerFindOne
   * @summary Get a lithology by id
   * @request GET:/api/v1/lithology/{id}
   * @secure
   */
  export namespace LithologyControllerFindOne {
    export type RequestParams = {
      /** LithologyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Lithology;
  }

  /**
   * No description
   * @tags lithology
   * @name LithologyControllerUpdate
   * @summary Update a lithology
   * @request PUT:/api/v1/lithology/{id}
   * @secure
   */
  export namespace LithologyControllerUpdate {
    export type RequestParams = {
      /** LithologyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLithologyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Lithology;
  }

  /**
   * No description
   * @tags lithology
   * @name LithologyControllerRemove
   * @summary Delete a lithology
   * @request DELETE:/api/v1/lithology/{id}
   * @secure
   */
  export namespace LithologyControllerRemove {
    export type RequestParams = {
      /** LithologyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lithRegOvpt
   * @name LithRegOvptControllerCreate
   * @summary Create a new lithRegOvpt
   * @request POST:/api/v1/lith-reg-ovpt
   * @secure
   */
  export namespace LithRegOvptControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLithRegOvptDto;
    export type RequestHeaders = {};
    export type ResponseBody = LithRegOvpt;
  }

  /**
   * No description
   * @tags lithRegOvpt
   * @name LithRegOvptControllerFindAll
   * @summary Get all lithRegOvpts with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lith-reg-ovpt
   * @secure
   */
  export namespace LithRegOvptControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LithRegOvptControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LithRegOvpt[];
    };
  }

  /**
   * No description
   * @tags lithRegOvpt
   * @name LithRegOvptControllerFindOne
   * @summary Get a lithRegOvpt by id
   * @request GET:/api/v1/lith-reg-ovpt/{id}
   * @secure
   */
  export namespace LithRegOvptControllerFindOne {
    export type RequestParams = {
      /** LithRegOvptId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LithRegOvpt;
  }

  /**
   * No description
   * @tags lithRegOvpt
   * @name LithRegOvptControllerUpdate
   * @summary Update a lithRegOvpt
   * @request PUT:/api/v1/lith-reg-ovpt/{id}
   * @secure
   */
  export namespace LithRegOvptControllerUpdate {
    export type RequestParams = {
      /** LithRegOvptId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLithRegOvptDto;
    export type RequestHeaders = {};
    export type ResponseBody = LithRegOvpt;
  }

  /**
   * No description
   * @tags lithRegOvpt
   * @name LithRegOvptControllerRemove
   * @summary Delete a lithRegOvpt
   * @request DELETE:/api/v1/lith-reg-ovpt/{id}
   * @secure
   */
  export namespace LithRegOvptControllerRemove {
    export type RequestParams = {
      /** LithRegOvptId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lithTexture
   * @name LithTextureControllerCreate
   * @summary Create a new lithTexture
   * @request POST:/api/v1/lith-texture
   * @secure
   */
  export namespace LithTextureControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLithTextureDto;
    export type RequestHeaders = {};
    export type ResponseBody = LithTexture;
  }

  /**
   * No description
   * @tags lithTexture
   * @name LithTextureControllerFindAll
   * @summary Get all lithTextures with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lith-texture
   * @secure
   */
  export namespace LithTextureControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LithTextureControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LithTexture[];
    };
  }

  /**
   * No description
   * @tags lithTexture
   * @name LithTextureControllerFindOne
   * @summary Get a lithTexture by id
   * @request GET:/api/v1/lith-texture/{id}
   * @secure
   */
  export namespace LithTextureControllerFindOne {
    export type RequestParams = {
      /** LithTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LithTexture;
  }

  /**
   * No description
   * @tags lithTexture
   * @name LithTextureControllerUpdate
   * @summary Update a lithTexture
   * @request PUT:/api/v1/lith-texture/{id}
   * @secure
   */
  export namespace LithTextureControllerUpdate {
    export type RequestParams = {
      /** LithTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLithTextureDto;
    export type RequestHeaders = {};
    export type ResponseBody = LithTexture;
  }

  /**
   * No description
   * @tags lithTexture
   * @name LithTextureControllerRemove
   * @summary Delete a lithTexture
   * @request DELETE:/api/v1/lith-texture/{id}
   * @secure
   */
  export namespace LithTextureControllerRemove {
    export type RequestParams = {
      /** LithTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lodeCode
   * @name LodeCodeControllerCreate
   * @summary Create a new lodeCode
   * @request POST:/api/v1/lode-code
   * @secure
   */
  export namespace LodeCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLodeCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LodeCode;
  }

  /**
   * No description
   * @tags lodeCode
   * @name LodeCodeControllerFindAll
   * @summary Get all lodeCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/lode-code
   * @secure
   */
  export namespace LodeCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LodeCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LodeCode[];
    };
  }

  /**
   * No description
   * @tags lodeCode
   * @name LodeCodeControllerFindOne
   * @summary Get a lodeCode by id
   * @request GET:/api/v1/lode-code/{id}
   * @secure
   */
  export namespace LodeCodeControllerFindOne {
    export type RequestParams = {
      /** LodeCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LodeCode;
  }

  /**
   * No description
   * @tags lodeCode
   * @name LodeCodeControllerUpdate
   * @summary Update a lodeCode
   * @request PUT:/api/v1/lode-code/{id}
   * @secure
   */
  export namespace LodeCodeControllerUpdate {
    export type RequestParams = {
      /** LodeCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLodeCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LodeCode;
  }

  /**
   * No description
   * @tags lodeCode
   * @name LodeCodeControllerRemove
   * @summary Delete a lodeCode
   * @request DELETE:/api/v1/lode-code/{id}
   * @secure
   */
  export namespace LodeCodeControllerRemove {
    export type RequestParams = {
      /** LodeCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags loggingEventType
   * @name LoggingEventTypeControllerCreate
   * @summary Create a new loggingEventType
   * @request POST:/api/v1/logging-event-type
   * @secure
   */
  export namespace LoggingEventTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLoggingEventTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LoggingEventType;
  }

  /**
   * No description
   * @tags loggingEventType
   * @name LoggingEventTypeControllerFindAll
   * @summary Get all loggingEventTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/logging-event-type
   * @secure
   */
  export namespace LoggingEventTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LoggingEventTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LoggingEventType[];
    };
  }

  /**
   * No description
   * @tags loggingEventType
   * @name LoggingEventTypeControllerFindOne
   * @summary Get a loggingEventType by id
   * @request GET:/api/v1/logging-event-type/{id}
   * @secure
   */
  export namespace LoggingEventTypeControllerFindOne {
    export type RequestParams = {
      /** LoggingEventTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LoggingEventType;
  }

  /**
   * No description
   * @tags loggingEventType
   * @name LoggingEventTypeControllerUpdate
   * @summary Update a loggingEventType
   * @request PUT:/api/v1/logging-event-type/{id}
   * @secure
   */
  export namespace LoggingEventTypeControllerUpdate {
    export type RequestParams = {
      /** LoggingEventTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLoggingEventTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = LoggingEventType;
  }

  /**
   * No description
   * @tags loggingEventType
   * @name LoggingEventTypeControllerRemove
   * @summary Delete a loggingEventType
   * @request DELETE:/api/v1/logging-event-type/{id}
   * @secure
   */
  export namespace LoggingEventTypeControllerRemove {
    export type RequestParams = {
      /** LoggingEventTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags machinery
   * @name MachineryControllerCreate
   * @summary Create a new machinery
   * @request POST:/api/v1/machinery
   * @secure
   */
  export namespace MachineryControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMachineryDto;
    export type RequestHeaders = {};
    export type ResponseBody = Machinery;
  }

  /**
   * No description
   * @tags machinery
   * @name MachineryControllerFindAll
   * @summary Get all machinerys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/machinery
   * @secure
   */
  export namespace MachineryControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MachineryControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Machinery[];
    };
  }

  /**
   * No description
   * @tags machinery
   * @name MachineryControllerFindOne
   * @summary Get a machinery by id
   * @request GET:/api/v1/machinery/{id}
   * @secure
   */
  export namespace MachineryControllerFindOne {
    export type RequestParams = {
      /** MachineryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Machinery;
  }

  /**
   * No description
   * @tags machinery
   * @name MachineryControllerUpdate
   * @summary Update a machinery
   * @request PUT:/api/v1/machinery/{id}
   * @secure
   */
  export namespace MachineryControllerUpdate {
    export type RequestParams = {
      /** MachineryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMachineryDto;
    export type RequestHeaders = {};
    export type ResponseBody = Machinery;
  }

  /**
   * No description
   * @tags machinery
   * @name MachineryControllerRemove
   * @summary Delete a machinery
   * @request DELETE:/api/v1/machinery/{id}
   * @secure
   */
  export namespace MachineryControllerRemove {
    export type RequestParams = {
      /** MachineryId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags machineryClassification
   * @name MachineryClassificationControllerCreate
   * @summary Create a new machineryClassification
   * @request POST:/api/v1/machinery-classification
   * @secure
   */
  export namespace MachineryClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMachineryClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = MachineryClassification;
  }

  /**
   * No description
   * @tags machineryClassification
   * @name MachineryClassificationControllerFindAll
   * @summary Get all machineryClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/machinery-classification
   * @secure
   */
  export namespace MachineryClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MachineryClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MachineryClassification[];
    };
  }

  /**
   * No description
   * @tags machineryClassification
   * @name MachineryClassificationControllerFindOne
   * @summary Get a machineryClassification by id
   * @request GET:/api/v1/machinery-classification/{id}
   * @secure
   */
  export namespace MachineryClassificationControllerFindOne {
    export type RequestParams = {
      /** MachineryClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MachineryClassification;
  }

  /**
   * No description
   * @tags machineryClassification
   * @name MachineryClassificationControllerUpdate
   * @summary Update a machineryClassification
   * @request PUT:/api/v1/machinery-classification/{id}
   * @secure
   */
  export namespace MachineryClassificationControllerUpdate {
    export type RequestParams = {
      /** MachineryClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMachineryClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = MachineryClassification;
  }

  /**
   * No description
   * @tags machineryClassification
   * @name MachineryClassificationControllerRemove
   * @summary Delete a machineryClassification
   * @request DELETE:/api/v1/machinery-classification/{id}
   * @secure
   */
  export namespace MachineryClassificationControllerRemove {
    export type RequestParams = {
      /** MachineryClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags machineryStatusClassification
   * @name MachineryStatusClassificationControllerCreate
   * @summary Create a new machineryStatusClassification
   * @request POST:/api/v1/machinery-status-classification
   * @secure
   */
  export namespace MachineryStatusClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMachineryStatusClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = MachineryStatusClassification;
  }

  /**
   * No description
   * @tags machineryStatusClassification
   * @name MachineryStatusClassificationControllerFindAll
   * @summary Get all machineryStatusClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/machinery-status-classification
   * @secure
   */
  export namespace MachineryStatusClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MachineryStatusClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MachineryStatusClassification[];
    };
  }

  /**
   * No description
   * @tags machineryStatusClassification
   * @name MachineryStatusClassificationControllerFindOne
   * @summary Get a machineryStatusClassification by id
   * @request GET:/api/v1/machinery-status-classification/{id}
   * @secure
   */
  export namespace MachineryStatusClassificationControllerFindOne {
    export type RequestParams = {
      /** MachineryStatusClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MachineryStatusClassification;
  }

  /**
   * No description
   * @tags machineryStatusClassification
   * @name MachineryStatusClassificationControllerUpdate
   * @summary Update a machineryStatusClassification
   * @request PUT:/api/v1/machinery-status-classification/{id}
   * @secure
   */
  export namespace MachineryStatusClassificationControllerUpdate {
    export type RequestParams = {
      /** MachineryStatusClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMachineryStatusClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = MachineryStatusClassification;
  }

  /**
   * No description
   * @tags machineryStatusClassification
   * @name MachineryStatusClassificationControllerRemove
   * @summary Delete a machineryStatusClassification
   * @request DELETE:/api/v1/machinery-status-classification/{id}
   * @secure
   */
  export namespace MachineryStatusClassificationControllerRemove {
    export type RequestParams = {
      /** MachineryStatusClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags magInt
   * @name MagIntControllerCreate
   * @summary Create a new magInt
   * @request POST:/api/v1/mag-int
   * @secure
   */
  export namespace MagIntControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMagIntDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagInt;
  }

  /**
   * No description
   * @tags magInt
   * @name MagIntControllerFindAll
   * @summary Get all magInts with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/mag-int
   * @secure
   */
  export namespace MagIntControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MagIntControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MagInt[];
    };
  }

  /**
   * No description
   * @tags magInt
   * @name MagIntControllerFindOne
   * @summary Get a magInt by id
   * @request GET:/api/v1/mag-int/{id}
   * @secure
   */
  export namespace MagIntControllerFindOne {
    export type RequestParams = {
      /** MagIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MagInt;
  }

  /**
   * No description
   * @tags magInt
   * @name MagIntControllerUpdate
   * @summary Update a magInt
   * @request PUT:/api/v1/mag-int/{id}
   * @secure
   */
  export namespace MagIntControllerUpdate {
    export type RequestParams = {
      /** MagIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMagIntDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagInt;
  }

  /**
   * No description
   * @tags magInt
   * @name MagIntControllerRemove
   * @summary Delete a magInt
   * @request DELETE:/api/v1/mag-int/{id}
   * @secure
   */
  export namespace MagIntControllerRemove {
    export type RequestParams = {
      /** MagIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags magSusFactor
   * @name MagSusFactorControllerCreate
   * @summary Create a new magSusFactor
   * @request POST:/api/v1/mag-sus-factor
   * @secure
   */
  export namespace MagSusFactorControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMagSusFactorDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagSusFactor;
  }

  /**
   * No description
   * @tags magSusFactor
   * @name MagSusFactorControllerFindAll
   * @summary Get all magSusFactors with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/mag-sus-factor
   * @secure
   */
  export namespace MagSusFactorControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MagSusFactorControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MagSusFactor[];
    };
  }

  /**
   * No description
   * @tags magSusFactor
   * @name MagSusFactorControllerFindOne
   * @summary Get a magSusFactor by id
   * @request GET:/api/v1/mag-sus-factor/{id}
   * @secure
   */
  export namespace MagSusFactorControllerFindOne {
    export type RequestParams = {
      /** MagSusFactorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MagSusFactor;
  }

  /**
   * No description
   * @tags magSusFactor
   * @name MagSusFactorControllerUpdate
   * @summary Update a magSusFactor
   * @request PUT:/api/v1/mag-sus-factor/{id}
   * @secure
   */
  export namespace MagSusFactorControllerUpdate {
    export type RequestParams = {
      /** MagSusFactorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMagSusFactorDto;
    export type RequestHeaders = {};
    export type ResponseBody = MagSusFactor;
  }

  /**
   * No description
   * @tags magSusFactor
   * @name MagSusFactorControllerRemove
   * @summary Delete a magSusFactor
   * @request DELETE:/api/v1/mag-sus-factor/{id}
   * @secure
   */
  export namespace MagSusFactorControllerRemove {
    export type RequestParams = {
      /** MagSusFactorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags mapSheet
   * @name MapSheetControllerCreate
   * @summary Create a new mapSheet
   * @request POST:/api/v1/map-sheet
   * @secure
   */
  export namespace MapSheetControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMapSheetDto;
    export type RequestHeaders = {};
    export type ResponseBody = MapSheet;
  }

  /**
   * No description
   * @tags mapSheet
   * @name MapSheetControllerFindAll
   * @summary Get all mapSheets with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/map-sheet
   * @secure
   */
  export namespace MapSheetControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MapSheetControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MapSheet[];
    };
  }

  /**
   * No description
   * @tags mapSheet
   * @name MapSheetControllerFindOne
   * @summary Get a mapSheet by id
   * @request GET:/api/v1/map-sheet/{id}
   * @secure
   */
  export namespace MapSheetControllerFindOne {
    export type RequestParams = {
      /** MapSheetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MapSheet;
  }

  /**
   * No description
   * @tags mapSheet
   * @name MapSheetControllerUpdate
   * @summary Update a mapSheet
   * @request PUT:/api/v1/map-sheet/{id}
   * @secure
   */
  export namespace MapSheetControllerUpdate {
    export type RequestParams = {
      /** MapSheetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMapSheetDto;
    export type RequestHeaders = {};
    export type ResponseBody = MapSheet;
  }

  /**
   * No description
   * @tags mapSheet
   * @name MapSheetControllerRemove
   * @summary Delete a mapSheet
   * @request DELETE:/api/v1/map-sheet/{id}
   * @secure
   */
  export namespace MapSheetControllerRemove {
    export type RequestParams = {
      /** MapSheetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags mapSurface
   * @name MapSurfaceControllerCreate
   * @summary Create a new mapSurface
   * @request POST:/api/v1/map-surface
   * @secure
   */
  export namespace MapSurfaceControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMapSurfaceDto;
    export type RequestHeaders = {};
    export type ResponseBody = MapSurface;
  }

  /**
   * No description
   * @tags mapSurface
   * @name MapSurfaceControllerFindAll
   * @summary Get all mapSurfaces with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/map-surface
   * @secure
   */
  export namespace MapSurfaceControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MapSurfaceControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MapSurface[];
    };
  }

  /**
   * No description
   * @tags mapSurface
   * @name MapSurfaceControllerFindOne
   * @summary Get a mapSurface by id
   * @request GET:/api/v1/map-surface/{id}
   * @secure
   */
  export namespace MapSurfaceControllerFindOne {
    export type RequestParams = {
      /** MapSurfaceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MapSurface;
  }

  /**
   * No description
   * @tags mapSurface
   * @name MapSurfaceControllerUpdate
   * @summary Update a mapSurface
   * @request PUT:/api/v1/map-surface/{id}
   * @secure
   */
  export namespace MapSurfaceControllerUpdate {
    export type RequestParams = {
      /** MapSurfaceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMapSurfaceDto;
    export type RequestHeaders = {};
    export type ResponseBody = MapSurface;
  }

  /**
   * No description
   * @tags mapSurface
   * @name MapSurfaceControllerRemove
   * @summary Delete a mapSurface
   * @request DELETE:/api/v1/map-surface/{id}
   * @secure
   */
  export namespace MapSurfaceControllerRemove {
    export type RequestParams = {
      /** MapSurfaceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags matrixComp
   * @name MatrixCompControllerCreate
   * @summary Create a new matrixComp
   * @request POST:/api/v1/matrix-comp
   * @secure
   */
  export namespace MatrixCompControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMatrixCompDto;
    export type RequestHeaders = {};
    export type ResponseBody = MatrixComp;
  }

  /**
   * No description
   * @tags matrixComp
   * @name MatrixCompControllerFindAll
   * @summary Get all matrixComps with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/matrix-comp
   * @secure
   */
  export namespace MatrixCompControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MatrixCompControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MatrixComp[];
    };
  }

  /**
   * No description
   * @tags matrixComp
   * @name MatrixCompControllerFindOne
   * @summary Get a matrixComp by id
   * @request GET:/api/v1/matrix-comp/{id}
   * @secure
   */
  export namespace MatrixCompControllerFindOne {
    export type RequestParams = {
      /** MatrixCompId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MatrixComp;
  }

  /**
   * No description
   * @tags matrixComp
   * @name MatrixCompControllerUpdate
   * @summary Update a matrixComp
   * @request PUT:/api/v1/matrix-comp/{id}
   * @secure
   */
  export namespace MatrixCompControllerUpdate {
    export type RequestParams = {
      /** MatrixCompId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMatrixCompDto;
    export type RequestHeaders = {};
    export type ResponseBody = MatrixComp;
  }

  /**
   * No description
   * @tags matrixComp
   * @name MatrixCompControllerRemove
   * @summary Delete a matrixComp
   * @request DELETE:/api/v1/matrix-comp/{id}
   * @secure
   */
  export namespace MatrixCompControllerRemove {
    export type RequestParams = {
      /** MatrixCompId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags meetingType
   * @name MeetingTypeControllerCreate
   * @summary Create a new meetingType
   * @request POST:/api/v1/meeting-type
   * @secure
   */
  export namespace MeetingTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMeetingTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MeetingType;
  }

  /**
   * No description
   * @tags meetingType
   * @name MeetingTypeControllerFindAll
   * @summary Get all meetingTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/meeting-type
   * @secure
   */
  export namespace MeetingTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MeetingTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MeetingType[];
    };
  }

  /**
   * No description
   * @tags meetingType
   * @name MeetingTypeControllerFindOne
   * @summary Get a meetingType by id
   * @request GET:/api/v1/meeting-type/{id}
   * @secure
   */
  export namespace MeetingTypeControllerFindOne {
    export type RequestParams = {
      /** MeetingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MeetingType;
  }

  /**
   * No description
   * @tags meetingType
   * @name MeetingTypeControllerUpdate
   * @summary Update a meetingType
   * @request PUT:/api/v1/meeting-type/{id}
   * @secure
   */
  export namespace MeetingTypeControllerUpdate {
    export type RequestParams = {
      /** MeetingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMeetingTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MeetingType;
  }

  /**
   * No description
   * @tags meetingType
   * @name MeetingTypeControllerRemove
   * @summary Delete a meetingType
   * @request DELETE:/api/v1/meeting-type/{id}
   * @secure
   */
  export namespace MeetingTypeControllerRemove {
    export type RequestParams = {
      /** MeetingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags meshSize
   * @name MeshSizeControllerCreate
   * @summary Create a new meshSize
   * @request POST:/api/v1/mesh-size
   * @secure
   */
  export namespace MeshSizeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMeshSizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MeshSize;
  }

  /**
   * No description
   * @tags meshSize
   * @name MeshSizeControllerFindAll
   * @summary Get all meshSizes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/mesh-size
   * @secure
   */
  export namespace MeshSizeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MeshSizeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MeshSize[];
    };
  }

  /**
   * No description
   * @tags meshSize
   * @name MeshSizeControllerFindOne
   * @summary Get a meshSize by id
   * @request GET:/api/v1/mesh-size/{id}
   * @secure
   */
  export namespace MeshSizeControllerFindOne {
    export type RequestParams = {
      /** MeshSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MeshSize;
  }

  /**
   * No description
   * @tags meshSize
   * @name MeshSizeControllerUpdate
   * @summary Update a meshSize
   * @request PUT:/api/v1/mesh-size/{id}
   * @secure
   */
  export namespace MeshSizeControllerUpdate {
    export type RequestParams = {
      /** MeshSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMeshSizeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MeshSize;
  }

  /**
   * No description
   * @tags meshSize
   * @name MeshSizeControllerRemove
   * @summary Delete a meshSize
   * @request DELETE:/api/v1/mesh-size/{id}
   * @secure
   */
  export namespace MeshSizeControllerRemove {
    export type RequestParams = {
      /** MeshSizeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags metamorphicGrade
   * @name MetamorphicGradeControllerCreate
   * @summary Create a new metamorphicGrade
   * @request POST:/api/v1/metamorphic-grade
   * @secure
   */
  export namespace MetamorphicGradeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMetamorphicGradeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MetamorphicGrade;
  }

  /**
   * No description
   * @tags metamorphicGrade
   * @name MetamorphicGradeControllerFindAll
   * @summary Get all metamorphicGrades with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/metamorphic-grade
   * @secure
   */
  export namespace MetamorphicGradeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MetamorphicGradeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MetamorphicGrade[];
    };
  }

  /**
   * No description
   * @tags metamorphicGrade
   * @name MetamorphicGradeControllerFindOne
   * @summary Get a metamorphicGrade by id
   * @request GET:/api/v1/metamorphic-grade/{id}
   * @secure
   */
  export namespace MetamorphicGradeControllerFindOne {
    export type RequestParams = {
      /** MetamorphicGradeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MetamorphicGrade;
  }

  /**
   * No description
   * @tags metamorphicGrade
   * @name MetamorphicGradeControllerUpdate
   * @summary Update a metamorphicGrade
   * @request PUT:/api/v1/metamorphic-grade/{id}
   * @secure
   */
  export namespace MetamorphicGradeControllerUpdate {
    export type RequestParams = {
      /** MetamorphicGradeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMetamorphicGradeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MetamorphicGrade;
  }

  /**
   * No description
   * @tags metamorphicGrade
   * @name MetamorphicGradeControllerRemove
   * @summary Delete a metamorphicGrade
   * @request DELETE:/api/v1/metamorphic-grade/{id}
   * @secure
   */
  export namespace MetamorphicGradeControllerRemove {
    export type RequestParams = {
      /** MetamorphicGradeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags minCode
   * @name MinCodeControllerCreate
   * @summary Create a new minCode
   * @request POST:/api/v1/min-code
   * @secure
   */
  export namespace MinCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMinCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinCode;
  }

  /**
   * No description
   * @tags minCode
   * @name MinCodeControllerFindAll
   * @summary Get all minCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/min-code
   * @secure
   */
  export namespace MinCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MinCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MinCode[];
    };
  }

  /**
   * No description
   * @tags minCode
   * @name MinCodeControllerFindOne
   * @summary Get a minCode by id
   * @request GET:/api/v1/min-code/{id}
   * @secure
   */
  export namespace MinCodeControllerFindOne {
    export type RequestParams = {
      /** MinCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MinCode;
  }

  /**
   * No description
   * @tags minCode
   * @name MinCodeControllerUpdate
   * @summary Update a minCode
   * @request PUT:/api/v1/min-code/{id}
   * @secure
   */
  export namespace MinCodeControllerUpdate {
    export type RequestParams = {
      /** MinCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMinCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinCode;
  }

  /**
   * No description
   * @tags minCode
   * @name MinCodeControllerRemove
   * @summary Delete a minCode
   * @request DELETE:/api/v1/min-code/{id}
   * @secure
   */
  export namespace MinCodeControllerRemove {
    export type RequestParams = {
      /** MinCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags minInt
   * @name MinIntControllerCreate
   * @summary Create a new minInt
   * @request POST:/api/v1/min-int
   * @secure
   */
  export namespace MinIntControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMinIntDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinInt;
  }

  /**
   * No description
   * @tags minInt
   * @name MinIntControllerFindAll
   * @summary Get all minInts with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/min-int
   * @secure
   */
  export namespace MinIntControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MinIntControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MinInt[];
    };
  }

  /**
   * No description
   * @tags minInt
   * @name MinIntControllerFindOne
   * @summary Get a minInt by id
   * @request GET:/api/v1/min-int/{id}
   * @secure
   */
  export namespace MinIntControllerFindOne {
    export type RequestParams = {
      /** MinIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MinInt;
  }

  /**
   * No description
   * @tags minInt
   * @name MinIntControllerUpdate
   * @summary Update a minInt
   * @request PUT:/api/v1/min-int/{id}
   * @secure
   */
  export namespace MinIntControllerUpdate {
    export type RequestParams = {
      /** MinIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMinIntDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinInt;
  }

  /**
   * No description
   * @tags minInt
   * @name MinIntControllerRemove
   * @summary Delete a minInt
   * @request DELETE:/api/v1/min-int/{id}
   * @secure
   */
  export namespace MinIntControllerRemove {
    export type RequestParams = {
      /** MinIntId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags minPotential
   * @name MinPotentialControllerCreate
   * @summary Create a new minPotential
   * @request POST:/api/v1/min-potential
   * @secure
   */
  export namespace MinPotentialControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMinPotentialDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinPotential;
  }

  /**
   * No description
   * @tags minPotential
   * @name MinPotentialControllerFindAll
   * @summary Get all minPotentials with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/min-potential
   * @secure
   */
  export namespace MinPotentialControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MinPotentialControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MinPotential[];
    };
  }

  /**
   * No description
   * @tags minPotential
   * @name MinPotentialControllerFindOne
   * @summary Get a minPotential by id
   * @request GET:/api/v1/min-potential/{id}
   * @secure
   */
  export namespace MinPotentialControllerFindOne {
    export type RequestParams = {
      /** MinPotentialId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MinPotential;
  }

  /**
   * No description
   * @tags minPotential
   * @name MinPotentialControllerUpdate
   * @summary Update a minPotential
   * @request PUT:/api/v1/min-potential/{id}
   * @secure
   */
  export namespace MinPotentialControllerUpdate {
    export type RequestParams = {
      /** MinPotentialId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMinPotentialDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinPotential;
  }

  /**
   * No description
   * @tags minPotential
   * @name MinPotentialControllerRemove
   * @summary Delete a minPotential
   * @request DELETE:/api/v1/min-potential/{id}
   * @secure
   */
  export namespace MinPotentialControllerRemove {
    export type RequestParams = {
      /** MinPotentialId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags minStyle
   * @name MinStyleControllerCreate
   * @summary Create a new minStyle
   * @request POST:/api/v1/min-style
   * @secure
   */
  export namespace MinStyleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMinStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinStyle;
  }

  /**
   * No description
   * @tags minStyle
   * @name MinStyleControllerFindAll
   * @summary Get all minStyles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/min-style
   * @secure
   */
  export namespace MinStyleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MinStyleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MinStyle[];
    };
  }

  /**
   * No description
   * @tags minStyle
   * @name MinStyleControllerFindOne
   * @summary Get a minStyle by id
   * @request GET:/api/v1/min-style/{id}
   * @secure
   */
  export namespace MinStyleControllerFindOne {
    export type RequestParams = {
      /** MinStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MinStyle;
  }

  /**
   * No description
   * @tags minStyle
   * @name MinStyleControllerUpdate
   * @summary Update a minStyle
   * @request PUT:/api/v1/min-style/{id}
   * @secure
   */
  export namespace MinStyleControllerUpdate {
    export type RequestParams = {
      /** MinStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMinStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = MinStyle;
  }

  /**
   * No description
   * @tags minStyle
   * @name MinStyleControllerRemove
   * @summary Delete a minStyle
   * @request DELETE:/api/v1/min-style/{id}
   * @secure
   */
  export namespace MinStyleControllerRemove {
    export type RequestParams = {
      /** MinStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags months
   * @name MonthsControllerCreate
   * @summary Create a new months
   * @request POST:/api/v1/months
   * @secure
   */
  export namespace MonthsControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMonthsDto;
    export type RequestHeaders = {};
    export type ResponseBody = Months;
  }

  /**
   * No description
   * @tags months
   * @name MonthsControllerFindAll
   * @summary Get all monthss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/months
   * @secure
   */
  export namespace MonthsControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MonthsControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Months[];
    };
  }

  /**
   * No description
   * @tags months
   * @name MonthsControllerFindOne
   * @summary Get a months by id
   * @request GET:/api/v1/months/{id}
   * @secure
   */
  export namespace MonthsControllerFindOne {
    export type RequestParams = {
      /** MonthsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Months;
  }

  /**
   * No description
   * @tags months
   * @name MonthsControllerUpdate
   * @summary Update a months
   * @request PUT:/api/v1/months/{id}
   * @secure
   */
  export namespace MonthsControllerUpdate {
    export type RequestParams = {
      /** MonthsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMonthsDto;
    export type RequestHeaders = {};
    export type ResponseBody = Months;
  }

  /**
   * No description
   * @tags months
   * @name MonthsControllerRemove
   * @summary Delete a months
   * @request DELETE:/api/v1/months/{id}
   * @secure
   */
  export namespace MonthsControllerRemove {
    export type RequestParams = {
      /** MonthsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags movementSense
   * @name MovementSenseControllerCreate
   * @summary Create a new movementSense
   * @request POST:/api/v1/movement-sense
   * @secure
   */
  export namespace MovementSenseControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMovementSenseDto;
    export type RequestHeaders = {};
    export type ResponseBody = MovementSense;
  }

  /**
   * No description
   * @tags movementSense
   * @name MovementSenseControllerFindAll
   * @summary Get all movementSenses with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/movement-sense
   * @secure
   */
  export namespace MovementSenseControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: MovementSenseControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: MovementSense[];
    };
  }

  /**
   * No description
   * @tags movementSense
   * @name MovementSenseControllerFindOne
   * @summary Get a movementSense by id
   * @request GET:/api/v1/movement-sense/{id}
   * @secure
   */
  export namespace MovementSenseControllerFindOne {
    export type RequestParams = {
      /** MovementSenseId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MovementSense;
  }

  /**
   * No description
   * @tags movementSense
   * @name MovementSenseControllerUpdate
   * @summary Update a movementSense
   * @request PUT:/api/v1/movement-sense/{id}
   * @secure
   */
  export namespace MovementSenseControllerUpdate {
    export type RequestParams = {
      /** MovementSenseId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateMovementSenseDto;
    export type RequestHeaders = {};
    export type ResponseBody = MovementSense;
  }

  /**
   * No description
   * @tags movementSense
   * @name MovementSenseControllerRemove
   * @summary Delete a movementSense
   * @request DELETE:/api/v1/movement-sense/{id}
   * @secure
   */
  export namespace MovementSenseControllerRemove {
    export type RequestParams = {
      /** MovementSenseId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags openJointSets
   * @name OpenJointSetsControllerCreate
   * @summary Create a new openJointSets
   * @request POST:/api/v1/open-joint-sets
   * @secure
   */
  export namespace OpenJointSetsControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOpenJointSetsDto;
    export type RequestHeaders = {};
    export type ResponseBody = OpenJointSets;
  }

  /**
   * No description
   * @tags openJointSets
   * @name OpenJointSetsControllerFindAll
   * @summary Get all openJointSetss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/open-joint-sets
   * @secure
   */
  export namespace OpenJointSetsControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: OpenJointSetsControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: OpenJointSets[];
    };
  }

  /**
   * No description
   * @tags openJointSets
   * @name OpenJointSetsControllerFindOne
   * @summary Get a openJointSets by id
   * @request GET:/api/v1/open-joint-sets/{id}
   * @secure
   */
  export namespace OpenJointSetsControllerFindOne {
    export type RequestParams = {
      /** OpenJointSetsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = OpenJointSets;
  }

  /**
   * No description
   * @tags openJointSets
   * @name OpenJointSetsControllerUpdate
   * @summary Update a openJointSets
   * @request PUT:/api/v1/open-joint-sets/{id}
   * @secure
   */
  export namespace OpenJointSetsControllerUpdate {
    export type RequestParams = {
      /** OpenJointSetsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOpenJointSetsDto;
    export type RequestHeaders = {};
    export type ResponseBody = OpenJointSets;
  }

  /**
   * No description
   * @tags openJointSets
   * @name OpenJointSetsControllerRemove
   * @summary Delete a openJointSets
   * @request DELETE:/api/v1/open-joint-sets/{id}
   * @secure
   */
  export namespace OpenJointSetsControllerRemove {
    export type RequestParams = {
      /** OpenJointSetsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags orientationPosition
   * @name OrientationPositionControllerCreate
   * @summary Create a new orientationPosition
   * @request POST:/api/v1/orientation-position
   * @secure
   */
  export namespace OrientationPositionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOrientationPositionDto;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationPosition;
  }

  /**
   * No description
   * @tags orientationPosition
   * @name OrientationPositionControllerFindAll
   * @summary Get all orientationPositions with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/orientation-position
   * @secure
   */
  export namespace OrientationPositionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: OrientationPositionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: OrientationPosition[];
    };
  }

  /**
   * No description
   * @tags orientationPosition
   * @name OrientationPositionControllerFindOne
   * @summary Get a orientationPosition by id
   * @request GET:/api/v1/orientation-position/{id}
   * @secure
   */
  export namespace OrientationPositionControllerFindOne {
    export type RequestParams = {
      /** OrientationPositionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationPosition;
  }

  /**
   * No description
   * @tags orientationPosition
   * @name OrientationPositionControllerUpdate
   * @summary Update a orientationPosition
   * @request PUT:/api/v1/orientation-position/{id}
   * @secure
   */
  export namespace OrientationPositionControllerUpdate {
    export type RequestParams = {
      /** OrientationPositionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOrientationPositionDto;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationPosition;
  }

  /**
   * No description
   * @tags orientationPosition
   * @name OrientationPositionControllerRemove
   * @summary Delete a orientationPosition
   * @request DELETE:/api/v1/orientation-position/{id}
   * @secure
   */
  export namespace OrientationPositionControllerRemove {
    export type RequestParams = {
      /** OrientationPositionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags orientationQuality
   * @name OrientationQualityControllerCreate
   * @summary Create a new orientationQuality
   * @request POST:/api/v1/orientation-quality
   * @secure
   */
  export namespace OrientationQualityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOrientationQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationQuality;
  }

  /**
   * No description
   * @tags orientationQuality
   * @name OrientationQualityControllerFindAll
   * @summary Get all orientationQualitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/orientation-quality
   * @secure
   */
  export namespace OrientationQualityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: OrientationQualityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: OrientationQuality[];
    };
  }

  /**
   * No description
   * @tags orientationQuality
   * @name OrientationQualityControllerFindOne
   * @summary Get a orientationQuality by id
   * @request GET:/api/v1/orientation-quality/{id}
   * @secure
   */
  export namespace OrientationQualityControllerFindOne {
    export type RequestParams = {
      /** OrientationQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationQuality;
  }

  /**
   * No description
   * @tags orientationQuality
   * @name OrientationQualityControllerUpdate
   * @summary Update a orientationQuality
   * @request PUT:/api/v1/orientation-quality/{id}
   * @secure
   */
  export namespace OrientationQualityControllerUpdate {
    export type RequestParams = {
      /** OrientationQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOrientationQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationQuality;
  }

  /**
   * No description
   * @tags orientationQuality
   * @name OrientationQualityControllerRemove
   * @summary Delete a orientationQuality
   * @request DELETE:/api/v1/orientation-quality/{id}
   * @secure
   */
  export namespace OrientationQualityControllerRemove {
    export type RequestParams = {
      /** OrientationQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags orientationType
   * @name OrientationTypeControllerCreate
   * @summary Create a new orientationType
   * @request POST:/api/v1/orientation-type
   * @secure
   */
  export namespace OrientationTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOrientationTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationType;
  }

  /**
   * No description
   * @tags orientationType
   * @name OrientationTypeControllerFindAll
   * @summary Get all orientationTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/orientation-type
   * @secure
   */
  export namespace OrientationTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: OrientationTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: OrientationType[];
    };
  }

  /**
   * No description
   * @tags orientationType
   * @name OrientationTypeControllerFindOne
   * @summary Get a orientationType by id
   * @request GET:/api/v1/orientation-type/{id}
   * @secure
   */
  export namespace OrientationTypeControllerFindOne {
    export type RequestParams = {
      /** OrientationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationType;
  }

  /**
   * No description
   * @tags orientationType
   * @name OrientationTypeControllerUpdate
   * @summary Update a orientationType
   * @request PUT:/api/v1/orientation-type/{id}
   * @secure
   */
  export namespace OrientationTypeControllerUpdate {
    export type RequestParams = {
      /** OrientationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOrientationTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = OrientationType;
  }

  /**
   * No description
   * @tags orientationType
   * @name OrientationTypeControllerRemove
   * @summary Delete a orientationType
   * @request DELETE:/api/v1/orientation-type/{id}
   * @secure
   */
  export namespace OrientationTypeControllerRemove {
    export type RequestParams = {
      /** OrientationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags oxidation
   * @name OxidationControllerCreate
   * @summary Create a new oxidation
   * @request POST:/api/v1/oxidation
   * @secure
   */
  export namespace OxidationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOxidationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Oxidation;
  }

  /**
   * No description
   * @tags oxidation
   * @name OxidationControllerFindAll
   * @summary Get all oxidations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/oxidation
   * @secure
   */
  export namespace OxidationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: OxidationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Oxidation[];
    };
  }

  /**
   * No description
   * @tags oxidation
   * @name OxidationControllerFindOne
   * @summary Get a oxidation by id
   * @request GET:/api/v1/oxidation/{id}
   * @secure
   */
  export namespace OxidationControllerFindOne {
    export type RequestParams = {
      /** OxidationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Oxidation;
  }

  /**
   * No description
   * @tags oxidation
   * @name OxidationControllerUpdate
   * @summary Update a oxidation
   * @request PUT:/api/v1/oxidation/{id}
   * @secure
   */
  export namespace OxidationControllerUpdate {
    export type RequestParams = {
      /** OxidationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOxidationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Oxidation;
  }

  /**
   * No description
   * @tags oxidation
   * @name OxidationControllerRemove
   * @summary Delete a oxidation
   * @request DELETE:/api/v1/oxidation/{id}
   * @secure
   */
  export namespace OxidationControllerRemove {
    export type RequestParams = {
      /** OxidationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags oxidationStyle
   * @name OxidationStyleControllerCreate
   * @summary Create a new oxidationStyle
   * @request POST:/api/v1/oxidation-style
   * @secure
   */
  export namespace OxidationStyleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOxidationStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = OxidationStyle;
  }

  /**
   * No description
   * @tags oxidationStyle
   * @name OxidationStyleControllerFindAll
   * @summary Get all oxidationStyles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/oxidation-style
   * @secure
   */
  export namespace OxidationStyleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: OxidationStyleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: OxidationStyle[];
    };
  }

  /**
   * No description
   * @tags oxidationStyle
   * @name OxidationStyleControllerFindOne
   * @summary Get a oxidationStyle by id
   * @request GET:/api/v1/oxidation-style/{id}
   * @secure
   */
  export namespace OxidationStyleControllerFindOne {
    export type RequestParams = {
      /** OxidationStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = OxidationStyle;
  }

  /**
   * No description
   * @tags oxidationStyle
   * @name OxidationStyleControllerUpdate
   * @summary Update a oxidationStyle
   * @request PUT:/api/v1/oxidation-style/{id}
   * @secure
   */
  export namespace OxidationStyleControllerUpdate {
    export type RequestParams = {
      /** OxidationStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateOxidationStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = OxidationStyle;
  }

  /**
   * No description
   * @tags oxidationStyle
   * @name OxidationStyleControllerRemove
   * @summary Delete a oxidationStyle
   * @request DELETE:/api/v1/oxidation-style/{id}
   * @secure
   */
  export namespace OxidationStyleControllerRemove {
    export type RequestParams = {
      /** OxidationStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags parageneticStage
   * @name ParageneticStageControllerCreate
   * @summary Create a new parageneticStage
   * @request POST:/api/v1/paragenetic-stage
   * @secure
   */
  export namespace ParageneticStageControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateParageneticStageDto;
    export type RequestHeaders = {};
    export type ResponseBody = ParageneticStage;
  }

  /**
   * No description
   * @tags parageneticStage
   * @name ParageneticStageControllerFindAll
   * @summary Get all parageneticStages with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/paragenetic-stage
   * @secure
   */
  export namespace ParageneticStageControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ParageneticStageControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ParageneticStage[];
    };
  }

  /**
   * No description
   * @tags parageneticStage
   * @name ParageneticStageControllerFindOne
   * @summary Get a parageneticStage by id
   * @request GET:/api/v1/paragenetic-stage/{id}
   * @secure
   */
  export namespace ParageneticStageControllerFindOne {
    export type RequestParams = {
      /** ParageneticStageId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ParageneticStage;
  }

  /**
   * No description
   * @tags parageneticStage
   * @name ParageneticStageControllerUpdate
   * @summary Update a parageneticStage
   * @request PUT:/api/v1/paragenetic-stage/{id}
   * @secure
   */
  export namespace ParageneticStageControllerUpdate {
    export type RequestParams = {
      /** ParageneticStageId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateParageneticStageDto;
    export type RequestHeaders = {};
    export type ResponseBody = ParageneticStage;
  }

  /**
   * No description
   * @tags parageneticStage
   * @name ParageneticStageControllerRemove
   * @summary Delete a parageneticStage
   * @request DELETE:/api/v1/paragenetic-stage/{id}
   * @secure
   */
  export namespace ParageneticStageControllerRemove {
    export type RequestParams = {
      /** ParageneticStageId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags parentCode
   * @name ParentCodeControllerCreate
   * @summary Create a new parentCode
   * @request POST:/api/v1/parent-code
   * @secure
   */
  export namespace ParentCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateParentCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ParentCode;
  }

  /**
   * No description
   * @tags parentCode
   * @name ParentCodeControllerFindAll
   * @summary Get all parentCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/parent-code
   * @secure
   */
  export namespace ParentCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ParentCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ParentCode[];
    };
  }

  /**
   * No description
   * @tags parentCode
   * @name ParentCodeControllerFindOne
   * @summary Get a parentCode by id
   * @request GET:/api/v1/parent-code/{id}
   * @secure
   */
  export namespace ParentCodeControllerFindOne {
    export type RequestParams = {
      /** ParentCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ParentCode;
  }

  /**
   * No description
   * @tags parentCode
   * @name ParentCodeControllerUpdate
   * @summary Update a parentCode
   * @request PUT:/api/v1/parent-code/{id}
   * @secure
   */
  export namespace ParentCodeControllerUpdate {
    export type RequestParams = {
      /** ParentCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateParentCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ParentCode;
  }

  /**
   * No description
   * @tags parentCode
   * @name ParentCodeControllerRemove
   * @summary Delete a parentCode
   * @request DELETE:/api/v1/parent-code/{id}
   * @secure
   */
  export namespace ParentCodeControllerRemove {
    export type RequestParams = {
      /** ParentCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags person
   * @name PersonControllerCreate
   * @summary Create a new person
   * @request POST:/api/v1/person
   * @secure
   */
  export namespace PersonControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePersonDto;
    export type RequestHeaders = {};
    export type ResponseBody = Person;
  }

  /**
   * No description
   * @tags person
   * @name PersonControllerFindAll
   * @summary Get all persons with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/person
   * @secure
   */
  export namespace PersonControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PersonControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Person[];
    };
  }

  /**
   * No description
   * @tags person
   * @name PersonControllerFindOne
   * @summary Get a person by id
   * @request GET:/api/v1/person/{id}
   * @secure
   */
  export namespace PersonControllerFindOne {
    export type RequestParams = {
      /** PersonId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Person;
  }

  /**
   * No description
   * @tags person
   * @name PersonControllerUpdate
   * @summary Update a person
   * @request PUT:/api/v1/person/{id}
   * @secure
   */
  export namespace PersonControllerUpdate {
    export type RequestParams = {
      /** PersonId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePersonDto;
    export type RequestHeaders = {};
    export type ResponseBody = Person;
  }

  /**
   * No description
   * @tags person
   * @name PersonControllerRemove
   * @summary Delete a person
   * @request DELETE:/api/v1/person/{id}
   * @secure
   */
  export namespace PersonControllerRemove {
    export type RequestParams = {
      /** PersonId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags personType
   * @name PersonTypeControllerCreate
   * @summary Create a new personType
   * @request POST:/api/v1/person-type
   * @secure
   */
  export namespace PersonTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePersonTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PersonType;
  }

  /**
   * No description
   * @tags personType
   * @name PersonTypeControllerFindAll
   * @summary Get all personTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/person-type
   * @secure
   */
  export namespace PersonTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PersonTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PersonType[];
    };
  }

  /**
   * No description
   * @tags personType
   * @name PersonTypeControllerFindOne
   * @summary Get a personType by id
   * @request GET:/api/v1/person-type/{id}
   * @secure
   */
  export namespace PersonTypeControllerFindOne {
    export type RequestParams = {
      /** PersonTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PersonType;
  }

  /**
   * No description
   * @tags personType
   * @name PersonTypeControllerUpdate
   * @summary Update a personType
   * @request PUT:/api/v1/person-type/{id}
   * @secure
   */
  export namespace PersonTypeControllerUpdate {
    export type RequestParams = {
      /** PersonTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePersonTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PersonType;
  }

  /**
   * No description
   * @tags personType
   * @name PersonTypeControllerRemove
   * @summary Delete a personType
   * @request DELETE:/api/v1/person-type/{id}
   * @secure
   */
  export namespace PersonTypeControllerRemove {
    export type RequestParams = {
      /** PersonTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags petrologyType
   * @name PetrologyTypeControllerCreate
   * @summary Create a new petrologyType
   * @request POST:/api/v1/petrology-type
   * @secure
   */
  export namespace PetrologyTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePetrologyTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PetrologyType;
  }

  /**
   * No description
   * @tags petrologyType
   * @name PetrologyTypeControllerFindAll
   * @summary Get all petrologyTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/petrology-type
   * @secure
   */
  export namespace PetrologyTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PetrologyTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PetrologyType[];
    };
  }

  /**
   * No description
   * @tags petrologyType
   * @name PetrologyTypeControllerFindOne
   * @summary Get a petrologyType by id
   * @request GET:/api/v1/petrology-type/{id}
   * @secure
   */
  export namespace PetrologyTypeControllerFindOne {
    export type RequestParams = {
      /** PetrologyTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PetrologyType;
  }

  /**
   * No description
   * @tags petrologyType
   * @name PetrologyTypeControllerUpdate
   * @summary Update a petrologyType
   * @request PUT:/api/v1/petrology-type/{id}
   * @secure
   */
  export namespace PetrologyTypeControllerUpdate {
    export type RequestParams = {
      /** PetrologyTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePetrologyTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PetrologyType;
  }

  /**
   * No description
   * @tags petrologyType
   * @name PetrologyTypeControllerRemove
   * @summary Delete a petrologyType
   * @request DELETE:/api/v1/petrology-type/{id}
   * @secure
   */
  export namespace PetrologyTypeControllerRemove {
    export type RequestParams = {
      /** PetrologyTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags photoClassification
   * @name PhotoClassificationControllerCreate
   * @summary Create a new photoClassification
   * @request POST:/api/v1/photo-classification
   * @secure
   */
  export namespace PhotoClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePhotoClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoClassification;
  }

  /**
   * No description
   * @tags photoClassification
   * @name PhotoClassificationControllerFindAll
   * @summary Get all photoClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/photo-classification
   * @secure
   */
  export namespace PhotoClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PhotoClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PhotoClassification[];
    };
  }

  /**
   * No description
   * @tags photoClassification
   * @name PhotoClassificationControllerFindOne
   * @summary Get a photoClassification by id
   * @request GET:/api/v1/photo-classification/{id}
   * @secure
   */
  export namespace PhotoClassificationControllerFindOne {
    export type RequestParams = {
      /** PhotoClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoClassification;
  }

  /**
   * No description
   * @tags photoClassification
   * @name PhotoClassificationControllerUpdate
   * @summary Update a photoClassification
   * @request PUT:/api/v1/photo-classification/{id}
   * @secure
   */
  export namespace PhotoClassificationControllerUpdate {
    export type RequestParams = {
      /** PhotoClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePhotoClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoClassification;
  }

  /**
   * No description
   * @tags photoClassification
   * @name PhotoClassificationControllerRemove
   * @summary Delete a photoClassification
   * @request DELETE:/api/v1/photo-classification/{id}
   * @secure
   */
  export namespace PhotoClassificationControllerRemove {
    export type RequestParams = {
      /** PhotoClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags photoLocationType
   * @name PhotoLocationTypeControllerCreate
   * @summary Create a new photoLocationType
   * @request POST:/api/v1/photo-location-type
   * @secure
   */
  export namespace PhotoLocationTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePhotoLocationTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoLocationType;
  }

  /**
   * No description
   * @tags photoLocationType
   * @name PhotoLocationTypeControllerFindAll
   * @summary Get all photoLocationTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/photo-location-type
   * @secure
   */
  export namespace PhotoLocationTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PhotoLocationTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PhotoLocationType[];
    };
  }

  /**
   * No description
   * @tags photoLocationType
   * @name PhotoLocationTypeControllerFindOne
   * @summary Get a photoLocationType by id
   * @request GET:/api/v1/photo-location-type/{id}
   * @secure
   */
  export namespace PhotoLocationTypeControllerFindOne {
    export type RequestParams = {
      /** PhotoLocationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoLocationType;
  }

  /**
   * No description
   * @tags photoLocationType
   * @name PhotoLocationTypeControllerUpdate
   * @summary Update a photoLocationType
   * @request PUT:/api/v1/photo-location-type/{id}
   * @secure
   */
  export namespace PhotoLocationTypeControllerUpdate {
    export type RequestParams = {
      /** PhotoLocationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePhotoLocationTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoLocationType;
  }

  /**
   * No description
   * @tags photoLocationType
   * @name PhotoLocationTypeControllerRemove
   * @summary Delete a photoLocationType
   * @request DELETE:/api/v1/photo-location-type/{id}
   * @secure
   */
  export namespace PhotoLocationTypeControllerRemove {
    export type RequestParams = {
      /** PhotoLocationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags photoType
   * @name PhotoTypeControllerCreate
   * @summary Create a new photoType
   * @request POST:/api/v1/photo-type
   * @secure
   */
  export namespace PhotoTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePhotoTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoType;
  }

  /**
   * No description
   * @tags photoType
   * @name PhotoTypeControllerFindAll
   * @summary Get all photoTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/photo-type
   * @secure
   */
  export namespace PhotoTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PhotoTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PhotoType[];
    };
  }

  /**
   * No description
   * @tags photoType
   * @name PhotoTypeControllerFindOne
   * @summary Get a photoType by id
   * @request GET:/api/v1/photo-type/{id}
   * @secure
   */
  export namespace PhotoTypeControllerFindOne {
    export type RequestParams = {
      /** PhotoTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoType;
  }

  /**
   * No description
   * @tags photoType
   * @name PhotoTypeControllerUpdate
   * @summary Update a photoType
   * @request PUT:/api/v1/photo-type/{id}
   * @secure
   */
  export namespace PhotoTypeControllerUpdate {
    export type RequestParams = {
      /** PhotoTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePhotoTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PhotoType;
  }

  /**
   * No description
   * @tags photoType
   * @name PhotoTypeControllerRemove
   * @summary Delete a photoType
   * @request DELETE:/api/v1/photo-type/{id}
   * @secure
   */
  export namespace PhotoTypeControllerRemove {
    export type RequestParams = {
      /** PhotoTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags plugMaterial
   * @name PlugMaterialControllerCreate
   * @summary Create a new plugMaterial
   * @request POST:/api/v1/plug-material
   * @secure
   */
  export namespace PlugMaterialControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePlugMaterialDto;
    export type RequestHeaders = {};
    export type ResponseBody = PlugMaterial;
  }

  /**
   * No description
   * @tags plugMaterial
   * @name PlugMaterialControllerFindAll
   * @summary Get all plugMaterials with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/plug-material
   * @secure
   */
  export namespace PlugMaterialControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PlugMaterialControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PlugMaterial[];
    };
  }

  /**
   * No description
   * @tags plugMaterial
   * @name PlugMaterialControllerFindOne
   * @summary Get a plugMaterial by id
   * @request GET:/api/v1/plug-material/{id}
   * @secure
   */
  export namespace PlugMaterialControllerFindOne {
    export type RequestParams = {
      /** PlugMaterialId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PlugMaterial;
  }

  /**
   * No description
   * @tags plugMaterial
   * @name PlugMaterialControllerUpdate
   * @summary Update a plugMaterial
   * @request PUT:/api/v1/plug-material/{id}
   * @secure
   */
  export namespace PlugMaterialControllerUpdate {
    export type RequestParams = {
      /** PlugMaterialId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePlugMaterialDto;
    export type RequestHeaders = {};
    export type ResponseBody = PlugMaterial;
  }

  /**
   * No description
   * @tags plugMaterial
   * @name PlugMaterialControllerRemove
   * @summary Delete a plugMaterial
   * @request DELETE:/api/v1/plug-material/{id}
   * @secure
   */
  export namespace PlugMaterialControllerRemove {
    export type RequestParams = {
      /** PlugMaterialId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags programCode
   * @name ProgramCodeControllerCreate
   * @summary Create a new programCode
   * @request POST:/api/v1/program-code
   * @secure
   */
  export namespace ProgramCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProgramCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ProgramCode;
  }

  /**
   * No description
   * @tags programCode
   * @name ProgramCodeControllerFindAll
   * @summary Get all programCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/program-code
   * @secure
   */
  export namespace ProgramCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ProgramCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ProgramCode[];
    };
  }

  /**
   * No description
   * @tags programCode
   * @name ProgramCodeControllerFindOne
   * @summary Get a programCode by id
   * @request GET:/api/v1/program-code/{id}
   * @secure
   */
  export namespace ProgramCodeControllerFindOne {
    export type RequestParams = {
      /** ProgramCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProgramCode;
  }

  /**
   * No description
   * @tags programCode
   * @name ProgramCodeControllerUpdate
   * @summary Update a programCode
   * @request PUT:/api/v1/program-code/{id}
   * @secure
   */
  export namespace ProgramCodeControllerUpdate {
    export type RequestParams = {
      /** ProgramCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProgramCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ProgramCode;
  }

  /**
   * No description
   * @tags programCode
   * @name ProgramCodeControllerRemove
   * @summary Delete a programCode
   * @request DELETE:/api/v1/program-code/{id}
   * @secure
   */
  export namespace ProgramCodeControllerRemove {
    export type RequestParams = {
      /** ProgramCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags programType
   * @name ProgramTypeControllerCreate
   * @summary Create a new programType
   * @request POST:/api/v1/program-type
   * @secure
   */
  export namespace ProgramTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProgramTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ProgramType;
  }

  /**
   * No description
   * @tags programType
   * @name ProgramTypeControllerFindAll
   * @summary Get all programTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/program-type
   * @secure
   */
  export namespace ProgramTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ProgramTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ProgramType[];
    };
  }

  /**
   * No description
   * @tags programType
   * @name ProgramTypeControllerFindOne
   * @summary Get a programType by id
   * @request GET:/api/v1/program-type/{id}
   * @secure
   */
  export namespace ProgramTypeControllerFindOne {
    export type RequestParams = {
      /** ProgramTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProgramType;
  }

  /**
   * No description
   * @tags programType
   * @name ProgramTypeControllerUpdate
   * @summary Update a programType
   * @request PUT:/api/v1/program-type/{id}
   * @secure
   */
  export namespace ProgramTypeControllerUpdate {
    export type RequestParams = {
      /** ProgramTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProgramTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ProgramType;
  }

  /**
   * No description
   * @tags programType
   * @name ProgramTypeControllerRemove
   * @summary Delete a programType
   * @request DELETE:/api/v1/program-type/{id}
   * @secure
   */
  export namespace ProgramTypeControllerRemove {
    export type RequestParams = {
      /** ProgramTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags protolithCode
   * @name ProtolithCodeControllerCreate
   * @summary Create a new protolithCode
   * @request POST:/api/v1/protolith-code
   * @secure
   */
  export namespace ProtolithCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProtolithCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ProtolithCode;
  }

  /**
   * No description
   * @tags protolithCode
   * @name ProtolithCodeControllerFindAll
   * @summary Get all protolithCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/protolith-code
   * @secure
   */
  export namespace ProtolithCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ProtolithCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ProtolithCode[];
    };
  }

  /**
   * No description
   * @tags protolithCode
   * @name ProtolithCodeControllerFindOne
   * @summary Get a protolithCode by id
   * @request GET:/api/v1/protolith-code/{id}
   * @secure
   */
  export namespace ProtolithCodeControllerFindOne {
    export type RequestParams = {
      /** ProtolithCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ProtolithCode;
  }

  /**
   * No description
   * @tags protolithCode
   * @name ProtolithCodeControllerUpdate
   * @summary Update a protolithCode
   * @request PUT:/api/v1/protolith-code/{id}
   * @secure
   */
  export namespace ProtolithCodeControllerUpdate {
    export type RequestParams = {
      /** ProtolithCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProtolithCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ProtolithCode;
  }

  /**
   * No description
   * @tags protolithCode
   * @name ProtolithCodeControllerRemove
   * @summary Delete a protolithCode
   * @request DELETE:/api/v1/protolith-code/{id}
   * @secure
   */
  export namespace ProtolithCodeControllerRemove {
    export type RequestParams = {
      /** ProtolithCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags provenance
   * @name ProvenanceControllerCreate
   * @summary Create a new provenance
   * @request POST:/api/v1/provenance
   * @secure
   */
  export namespace ProvenanceControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProvenanceDto;
    export type RequestHeaders = {};
    export type ResponseBody = Provenance;
  }

  /**
   * No description
   * @tags provenance
   * @name ProvenanceControllerFindAll
   * @summary Get all provenances with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/provenance
   * @secure
   */
  export namespace ProvenanceControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ProvenanceControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Provenance[];
    };
  }

  /**
   * No description
   * @tags provenance
   * @name ProvenanceControllerFindOne
   * @summary Get a provenance by id
   * @request GET:/api/v1/provenance/{id}
   * @secure
   */
  export namespace ProvenanceControllerFindOne {
    export type RequestParams = {
      /** ProvenanceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Provenance;
  }

  /**
   * No description
   * @tags provenance
   * @name ProvenanceControllerUpdate
   * @summary Update a provenance
   * @request PUT:/api/v1/provenance/{id}
   * @secure
   */
  export namespace ProvenanceControllerUpdate {
    export type RequestParams = {
      /** ProvenanceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateProvenanceDto;
    export type RequestHeaders = {};
    export type ResponseBody = Provenance;
  }

  /**
   * No description
   * @tags provenance
   * @name ProvenanceControllerRemove
   * @summary Delete a provenance
   * @request DELETE:/api/v1/provenance/{id}
   * @secure
   */
  export namespace ProvenanceControllerRemove {
    export type RequestParams = {
      /** ProvenanceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags ptSiteType
   * @name PtSiteTypeControllerCreate
   * @summary Create a new ptSiteType
   * @request POST:/api/v1/pt-site-type
   * @secure
   */
  export namespace PtSiteTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePtSiteTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PtSiteType;
  }

  /**
   * No description
   * @tags ptSiteType
   * @name PtSiteTypeControllerFindAll
   * @summary Get all ptSiteTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pt-site-type
   * @secure
   */
  export namespace PtSiteTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PtSiteTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PtSiteType[];
    };
  }

  /**
   * No description
   * @tags ptSiteType
   * @name PtSiteTypeControllerFindOne
   * @summary Get a ptSiteType by id
   * @request GET:/api/v1/pt-site-type/{id}
   * @secure
   */
  export namespace PtSiteTypeControllerFindOne {
    export type RequestParams = {
      /** PtSiteTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PtSiteType;
  }

  /**
   * No description
   * @tags ptSiteType
   * @name PtSiteTypeControllerUpdate
   * @summary Update a ptSiteType
   * @request PUT:/api/v1/pt-site-type/{id}
   * @secure
   */
  export namespace PtSiteTypeControllerUpdate {
    export type RequestParams = {
      /** PtSiteTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePtSiteTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = PtSiteType;
  }

  /**
   * No description
   * @tags ptSiteType
   * @name PtSiteTypeControllerRemove
   * @summary Delete a ptSiteType
   * @request DELETE:/api/v1/pt-site-type/{id}
   * @secure
   */
  export namespace PtSiteTypeControllerRemove {
    export type RequestParams = {
      /** PtSiteTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcGradeRange
   * @name QcGradeRangeControllerCreate
   * @summary Create a new qcGradeRange
   * @request POST:/api/v1/qc-grade-range
   * @secure
   */
  export namespace QcGradeRangeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcGradeRangeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcGradeRange;
  }

  /**
   * No description
   * @tags qcGradeRange
   * @name QcGradeRangeControllerFindAll
   * @summary Get all qcGradeRanges with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-grade-range
   * @secure
   */
  export namespace QcGradeRangeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcGradeRangeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcGradeRange[];
    };
  }

  /**
   * No description
   * @tags qcGradeRange
   * @name QcGradeRangeControllerFindOne
   * @summary Get a qcGradeRange by id
   * @request GET:/api/v1/qc-grade-range/{id}
   * @secure
   */
  export namespace QcGradeRangeControllerFindOne {
    export type RequestParams = {
      /** QcGradeRangeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcGradeRange;
  }

  /**
   * No description
   * @tags qcGradeRange
   * @name QcGradeRangeControllerUpdate
   * @summary Update a qcGradeRange
   * @request PUT:/api/v1/qc-grade-range/{id}
   * @secure
   */
  export namespace QcGradeRangeControllerUpdate {
    export type RequestParams = {
      /** QcGradeRangeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcGradeRangeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcGradeRange;
  }

  /**
   * No description
   * @tags qcGradeRange
   * @name QcGradeRangeControllerRemove
   * @summary Delete a qcGradeRange
   * @request DELETE:/api/v1/qc-grade-range/{id}
   * @secure
   */
  export namespace QcGradeRangeControllerRemove {
    export type RequestParams = {
      /** QcGradeRangeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags region
   * @name RegionControllerCreate
   * @summary Create a new region
   * @request POST:/api/v1/region
   * @secure
   */
  export namespace RegionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRegionDto;
    export type RequestHeaders = {};
    export type ResponseBody = Region;
  }

  /**
   * No description
   * @tags region
   * @name RegionControllerFindAll
   * @summary Get all regions with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/region
   * @secure
   */
  export namespace RegionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RegionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Region[];
    };
  }

  /**
   * No description
   * @tags region
   * @name RegionControllerFindOne
   * @summary Get a region by id
   * @request GET:/api/v1/region/{id}
   * @secure
   */
  export namespace RegionControllerFindOne {
    export type RequestParams = {
      /** RegionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Region;
  }

  /**
   * No description
   * @tags region
   * @name RegionControllerUpdate
   * @summary Update a region
   * @request PUT:/api/v1/region/{id}
   * @secure
   */
  export namespace RegionControllerUpdate {
    export type RequestParams = {
      /** RegionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRegionDto;
    export type RequestHeaders = {};
    export type ResponseBody = Region;
  }

  /**
   * No description
   * @tags region
   * @name RegionControllerRemove
   * @summary Delete a region
   * @request DELETE:/api/v1/region/{id}
   * @secure
   */
  export namespace RegionControllerRemove {
    export type RequestParams = {
      /** RegionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags relog
   * @name RelogControllerCreate
   * @summary Create a new relog
   * @request POST:/api/v1/relog
   * @secure
   */
  export namespace RelogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRelogDto;
    export type RequestHeaders = {};
    export type ResponseBody = Relog;
  }

  /**
   * No description
   * @tags relog
   * @name RelogControllerFindAll
   * @summary Get all relogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/relog
   * @secure
   */
  export namespace RelogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RelogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Relog[];
    };
  }

  /**
   * No description
   * @tags relog
   * @name RelogControllerFindOne
   * @summary Get a relog by id
   * @request GET:/api/v1/relog/{id}
   * @secure
   */
  export namespace RelogControllerFindOne {
    export type RequestParams = {
      /** RelogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Relog;
  }

  /**
   * No description
   * @tags relog
   * @name RelogControllerUpdate
   * @summary Update a relog
   * @request PUT:/api/v1/relog/{id}
   * @secure
   */
  export namespace RelogControllerUpdate {
    export type RequestParams = {
      /** RelogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRelogDto;
    export type RequestHeaders = {};
    export type ResponseBody = Relog;
  }

  /**
   * No description
   * @tags relog
   * @name RelogControllerRemove
   * @summary Delete a relog
   * @request DELETE:/api/v1/relog/{id}
   * @secure
   */
  export namespace RelogControllerRemove {
    export type RequestParams = {
      /** RelogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags reportingClassification
   * @name ReportingClassificationControllerCreate
   * @summary Create a new reportingClassification
   * @request POST:/api/v1/reporting-classification
   * @secure
   */
  export namespace ReportingClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateReportingClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingClassification;
  }

  /**
   * No description
   * @tags reportingClassification
   * @name ReportingClassificationControllerFindAll
   * @summary Get all reportingClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/reporting-classification
   * @secure
   */
  export namespace ReportingClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ReportingClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ReportingClassification[];
    };
  }

  /**
   * No description
   * @tags reportingClassification
   * @name ReportingClassificationControllerFindOne
   * @summary Get a reportingClassification by id
   * @request GET:/api/v1/reporting-classification/{id}
   * @secure
   */
  export namespace ReportingClassificationControllerFindOne {
    export type RequestParams = {
      /** ReportingClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingClassification;
  }

  /**
   * No description
   * @tags reportingClassification
   * @name ReportingClassificationControllerUpdate
   * @summary Update a reportingClassification
   * @request PUT:/api/v1/reporting-classification/{id}
   * @secure
   */
  export namespace ReportingClassificationControllerUpdate {
    export type RequestParams = {
      /** ReportingClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateReportingClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingClassification;
  }

  /**
   * No description
   * @tags reportingClassification
   * @name ReportingClassificationControllerRemove
   * @summary Delete a reportingClassification
   * @request DELETE:/api/v1/reporting-classification/{id}
   * @secure
   */
  export namespace ReportingClassificationControllerRemove {
    export type RequestParams = {
      /** ReportingClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags reportingDatePeriod
   * @name ReportingDatePeriodControllerCreate
   * @summary Create a new reportingDatePeriod
   * @request POST:/api/v1/reporting-date-period
   * @secure
   */
  export namespace ReportingDatePeriodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateReportingDatePeriodDto;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingDatePeriod;
  }

  /**
   * No description
   * @tags reportingDatePeriod
   * @name ReportingDatePeriodControllerFindAll
   * @summary Get all reportingDatePeriods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/reporting-date-period
   * @secure
   */
  export namespace ReportingDatePeriodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ReportingDatePeriodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ReportingDatePeriod[];
    };
  }

  /**
   * No description
   * @tags reportingDatePeriod
   * @name ReportingDatePeriodControllerFindOne
   * @summary Get a reportingDatePeriod by id
   * @request GET:/api/v1/reporting-date-period/{id}
   * @secure
   */
  export namespace ReportingDatePeriodControllerFindOne {
    export type RequestParams = {
      /** ReportingDatePeriodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingDatePeriod;
  }

  /**
   * No description
   * @tags reportingDatePeriod
   * @name ReportingDatePeriodControllerUpdate
   * @summary Update a reportingDatePeriod
   * @request PUT:/api/v1/reporting-date-period/{id}
   * @secure
   */
  export namespace ReportingDatePeriodControllerUpdate {
    export type RequestParams = {
      /** ReportingDatePeriodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateReportingDatePeriodDto;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingDatePeriod;
  }

  /**
   * No description
   * @tags reportingDatePeriod
   * @name ReportingDatePeriodControllerRemove
   * @summary Delete a reportingDatePeriod
   * @request DELETE:/api/v1/reporting-date-period/{id}
   * @secure
   */
  export namespace ReportingDatePeriodControllerRemove {
    export type RequestParams = {
      /** ReportingDatePeriodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags reportingType
   * @name ReportingTypeControllerCreate
   * @summary Create a new reportingType
   * @request POST:/api/v1/reporting-type
   * @secure
   */
  export namespace ReportingTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateReportingTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingType;
  }

  /**
   * No description
   * @tags reportingType
   * @name ReportingTypeControllerFindAll
   * @summary Get all reportingTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/reporting-type
   * @secure
   */
  export namespace ReportingTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ReportingTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ReportingType[];
    };
  }

  /**
   * No description
   * @tags reportingType
   * @name ReportingTypeControllerFindOne
   * @summary Get a reportingType by id
   * @request GET:/api/v1/reporting-type/{id}
   * @secure
   */
  export namespace ReportingTypeControllerFindOne {
    export type RequestParams = {
      /** ReportingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingType;
  }

  /**
   * No description
   * @tags reportingType
   * @name ReportingTypeControllerUpdate
   * @summary Update a reportingType
   * @request PUT:/api/v1/reporting-type/{id}
   * @secure
   */
  export namespace ReportingTypeControllerUpdate {
    export type RequestParams = {
      /** ReportingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateReportingTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = ReportingType;
  }

  /**
   * No description
   * @tags reportingType
   * @name ReportingTypeControllerRemove
   * @summary Delete a reportingType
   * @request DELETE:/api/v1/reporting-type/{id}
   * @secure
   */
  export namespace ReportingTypeControllerRemove {
    export type RequestParams = {
      /** ReportingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rigType
   * @name RigTypeControllerCreate
   * @summary Create a new rigType
   * @request POST:/api/v1/rig-type
   * @secure
   */
  export namespace RigTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRigTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = RigType;
  }

  /**
   * No description
   * @tags rigType
   * @name RigTypeControllerFindAll
   * @summary Get all rigTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/rig-type
   * @secure
   */
  export namespace RigTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RigTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RigType[];
    };
  }

  /**
   * No description
   * @tags rigType
   * @name RigTypeControllerFindOne
   * @summary Get a rigType by id
   * @request GET:/api/v1/rig-type/{id}
   * @secure
   */
  export namespace RigTypeControllerFindOne {
    export type RequestParams = {
      /** RigTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RigType;
  }

  /**
   * No description
   * @tags rigType
   * @name RigTypeControllerUpdate
   * @summary Update a rigType
   * @request PUT:/api/v1/rig-type/{id}
   * @secure
   */
  export namespace RigTypeControllerUpdate {
    export type RequestParams = {
      /** RigTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRigTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = RigType;
  }

  /**
   * No description
   * @tags rigType
   * @name RigTypeControllerRemove
   * @summary Delete a rigType
   * @request DELETE:/api/v1/rig-type/{id}
   * @secure
   */
  export namespace RigTypeControllerRemove {
    export type RequestParams = {
      /** RigTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rockMassFabric
   * @name RockMassFabricControllerCreate
   * @summary Create a new rockMassFabric
   * @request POST:/api/v1/rock-mass-fabric
   * @secure
   */
  export namespace RockMassFabricControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRockMassFabricDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockMassFabric;
  }

  /**
   * No description
   * @tags rockMassFabric
   * @name RockMassFabricControllerFindAll
   * @summary Get all rockMassFabrics with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/rock-mass-fabric
   * @secure
   */
  export namespace RockMassFabricControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RockMassFabricControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RockMassFabric[];
    };
  }

  /**
   * No description
   * @tags rockMassFabric
   * @name RockMassFabricControllerFindOne
   * @summary Get a rockMassFabric by id
   * @request GET:/api/v1/rock-mass-fabric/{id}
   * @secure
   */
  export namespace RockMassFabricControllerFindOne {
    export type RequestParams = {
      /** RockMassFabricId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RockMassFabric;
  }

  /**
   * No description
   * @tags rockMassFabric
   * @name RockMassFabricControllerUpdate
   * @summary Update a rockMassFabric
   * @request PUT:/api/v1/rock-mass-fabric/{id}
   * @secure
   */
  export namespace RockMassFabricControllerUpdate {
    export type RequestParams = {
      /** RockMassFabricId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRockMassFabricDto;
    export type RequestHeaders = {};
    export type ResponseBody = RockMassFabric;
  }

  /**
   * No description
   * @tags rockMassFabric
   * @name RockMassFabricControllerRemove
   * @summary Delete a rockMassFabric
   * @request DELETE:/api/v1/rock-mass-fabric/{id}
   * @secure
   */
  export namespace RockMassFabricControllerRemove {
    export type RequestParams = {
      /** RockMassFabricId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags rowStatus
   * @name RowStatusControllerCreate
   * @summary Create a new rowStatus
   * @request POST:/api/v1/row-status
   * @secure
   */
  export namespace RowStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRowStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = RowStatus;
  }

  /**
   * No description
   * @tags rowStatus
   * @name RowStatusControllerFindAll
   * @summary Get all rowStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/row-status
   * @secure
   */
  export namespace RowStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: RowStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: RowStatus[];
    };
  }

  /**
   * No description
   * @tags rowStatus
   * @name RowStatusControllerFindOne
   * @summary Get a rowStatus by id
   * @request GET:/api/v1/row-status/{id}
   * @secure
   */
  export namespace RowStatusControllerFindOne {
    export type RequestParams = {
      /** RowStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RowStatus;
  }

  /**
   * No description
   * @tags rowStatus
   * @name RowStatusControllerUpdate
   * @summary Update a rowStatus
   * @request PUT:/api/v1/row-status/{id}
   * @secure
   */
  export namespace RowStatusControllerUpdate {
    export type RequestParams = {
      /** RowStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateRowStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = RowStatus;
  }

  /**
   * No description
   * @tags rowStatus
   * @name RowStatusControllerRemove
   * @summary Delete a rowStatus
   * @request DELETE:/api/v1/row-status/{id}
   * @secure
   */
  export namespace RowStatusControllerRemove {
    export type RequestParams = {
      /** RowStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleClassification
   * @name SampleClassificationControllerCreate
   * @summary Create a new sampleClassification
   * @request POST:/api/v1/sample-classification
   * @secure
   */
  export namespace SampleClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleClassification;
  }

  /**
   * No description
   * @tags sampleClassification
   * @name SampleClassificationControllerFindAll
   * @summary Get all sampleClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-classification
   * @secure
   */
  export namespace SampleClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleClassification[];
    };
  }

  /**
   * No description
   * @tags sampleClassification
   * @name SampleClassificationControllerFindOne
   * @summary Get a sampleClassification by id
   * @request GET:/api/v1/sample-classification/{id}
   * @secure
   */
  export namespace SampleClassificationControllerFindOne {
    export type RequestParams = {
      /** SampleClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleClassification;
  }

  /**
   * No description
   * @tags sampleClassification
   * @name SampleClassificationControllerUpdate
   * @summary Update a sampleClassification
   * @request PUT:/api/v1/sample-classification/{id}
   * @secure
   */
  export namespace SampleClassificationControllerUpdate {
    export type RequestParams = {
      /** SampleClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleClassification;
  }

  /**
   * No description
   * @tags sampleClassification
   * @name SampleClassificationControllerRemove
   * @summary Delete a sampleClassification
   * @request DELETE:/api/v1/sample-classification/{id}
   * @secure
   */
  export namespace SampleClassificationControllerRemove {
    export type RequestParams = {
      /** SampleClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleCondition
   * @name SampleConditionControllerCreate
   * @summary Create a new sampleCondition
   * @request POST:/api/v1/sample-condition
   * @secure
   */
  export namespace SampleConditionControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleConditionDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleCondition;
  }

  /**
   * No description
   * @tags sampleCondition
   * @name SampleConditionControllerFindAll
   * @summary Get all sampleConditions with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-condition
   * @secure
   */
  export namespace SampleConditionControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleConditionControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleCondition[];
    };
  }

  /**
   * No description
   * @tags sampleCondition
   * @name SampleConditionControllerFindOne
   * @summary Get a sampleCondition by id
   * @request GET:/api/v1/sample-condition/{id}
   * @secure
   */
  export namespace SampleConditionControllerFindOne {
    export type RequestParams = {
      /** SampleConditionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleCondition;
  }

  /**
   * No description
   * @tags sampleCondition
   * @name SampleConditionControllerUpdate
   * @summary Update a sampleCondition
   * @request PUT:/api/v1/sample-condition/{id}
   * @secure
   */
  export namespace SampleConditionControllerUpdate {
    export type RequestParams = {
      /** SampleConditionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleConditionDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleCondition;
  }

  /**
   * No description
   * @tags sampleCondition
   * @name SampleConditionControllerRemove
   * @summary Delete a sampleCondition
   * @request DELETE:/api/v1/sample-condition/{id}
   * @secure
   */
  export namespace SampleConditionControllerRemove {
    export type RequestParams = {
      /** SampleConditionId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleMethod
   * @name SampleMethodControllerCreate
   * @summary Create a new sampleMethod
   * @request POST:/api/v1/sample-method
   * @secure
   */
  export namespace SampleMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleMethod;
  }

  /**
   * No description
   * @tags sampleMethod
   * @name SampleMethodControllerFindAll
   * @summary Get all sampleMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-method
   * @secure
   */
  export namespace SampleMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleMethod[];
    };
  }

  /**
   * No description
   * @tags sampleMethod
   * @name SampleMethodControllerFindOne
   * @summary Get a sampleMethod by id
   * @request GET:/api/v1/sample-method/{id}
   * @secure
   */
  export namespace SampleMethodControllerFindOne {
    export type RequestParams = {
      /** SampleMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleMethod;
  }

  /**
   * No description
   * @tags sampleMethod
   * @name SampleMethodControllerUpdate
   * @summary Update a sampleMethod
   * @request PUT:/api/v1/sample-method/{id}
   * @secure
   */
  export namespace SampleMethodControllerUpdate {
    export type RequestParams = {
      /** SampleMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleMethod;
  }

  /**
   * No description
   * @tags sampleMethod
   * @name SampleMethodControllerRemove
   * @summary Delete a sampleMethod
   * @request DELETE:/api/v1/sample-method/{id}
   * @secure
   */
  export namespace SampleMethodControllerRemove {
    export type RequestParams = {
      /** SampleMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags samplePackingType
   * @name SamplePackingTypeControllerCreate
   * @summary Create a new samplePackingType
   * @request POST:/api/v1/sample-packing-type
   * @secure
   */
  export namespace SamplePackingTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSamplePackingTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SamplePackingType;
  }

  /**
   * No description
   * @tags samplePackingType
   * @name SamplePackingTypeControllerFindAll
   * @summary Get all samplePackingTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-packing-type
   * @secure
   */
  export namespace SamplePackingTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SamplePackingTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SamplePackingType[];
    };
  }

  /**
   * No description
   * @tags samplePackingType
   * @name SamplePackingTypeControllerFindOne
   * @summary Get a samplePackingType by id
   * @request GET:/api/v1/sample-packing-type/{id}
   * @secure
   */
  export namespace SamplePackingTypeControllerFindOne {
    export type RequestParams = {
      /** SamplePackingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SamplePackingType;
  }

  /**
   * No description
   * @tags samplePackingType
   * @name SamplePackingTypeControllerUpdate
   * @summary Update a samplePackingType
   * @request PUT:/api/v1/sample-packing-type/{id}
   * @secure
   */
  export namespace SamplePackingTypeControllerUpdate {
    export type RequestParams = {
      /** SamplePackingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSamplePackingTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SamplePackingType;
  }

  /**
   * No description
   * @tags samplePackingType
   * @name SamplePackingTypeControllerRemove
   * @summary Delete a samplePackingType
   * @request DELETE:/api/v1/sample-packing-type/{id}
   * @secure
   */
  export namespace SamplePackingTypeControllerRemove {
    export type RequestParams = {
      /** SamplePackingTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleTestType
   * @name SampleTestTypeControllerCreate
   * @summary Create a new sampleTestType
   * @request POST:/api/v1/sample-test-type
   * @secure
   */
  export namespace SampleTestTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleTestTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleTestType;
  }

  /**
   * No description
   * @tags sampleTestType
   * @name SampleTestTypeControllerFindAll
   * @summary Get all sampleTestTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-test-type
   * @secure
   */
  export namespace SampleTestTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleTestTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleTestType[];
    };
  }

  /**
   * No description
   * @tags sampleTestType
   * @name SampleTestTypeControllerFindOne
   * @summary Get a sampleTestType by id
   * @request GET:/api/v1/sample-test-type/{id}
   * @secure
   */
  export namespace SampleTestTypeControllerFindOne {
    export type RequestParams = {
      /** SampleTestTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleTestType;
  }

  /**
   * No description
   * @tags sampleTestType
   * @name SampleTestTypeControllerUpdate
   * @summary Update a sampleTestType
   * @request PUT:/api/v1/sample-test-type/{id}
   * @secure
   */
  export namespace SampleTestTypeControllerUpdate {
    export type RequestParams = {
      /** SampleTestTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleTestTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleTestType;
  }

  /**
   * No description
   * @tags sampleTestType
   * @name SampleTestTypeControllerRemove
   * @summary Delete a sampleTestType
   * @request DELETE:/api/v1/sample-test-type/{id}
   * @secure
   */
  export namespace SampleTestTypeControllerRemove {
    export type RequestParams = {
      /** SampleTestTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sampleType
   * @name SampleTypeControllerCreate
   * @summary Create a new sampleType
   * @request POST:/api/v1/sample-type
   * @secure
   */
  export namespace SampleTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSampleTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleType;
  }

  /**
   * No description
   * @tags sampleType
   * @name SampleTypeControllerFindAll
   * @summary Get all sampleTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sample-type
   * @secure
   */
  export namespace SampleTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SampleTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SampleType[];
    };
  }

  /**
   * No description
   * @tags sampleType
   * @name SampleTypeControllerFindOne
   * @summary Get a sampleType by id
   * @request GET:/api/v1/sample-type/{id}
   * @secure
   */
  export namespace SampleTypeControllerFindOne {
    export type RequestParams = {
      /** SampleTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SampleType;
  }

  /**
   * No description
   * @tags sampleType
   * @name SampleTypeControllerUpdate
   * @summary Update a sampleType
   * @request PUT:/api/v1/sample-type/{id}
   * @secure
   */
  export namespace SampleTypeControllerUpdate {
    export type RequestParams = {
      /** SampleTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSampleTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SampleType;
  }

  /**
   * No description
   * @tags sampleType
   * @name SampleTypeControllerRemove
   * @summary Delete a sampleType
   * @request DELETE:/api/v1/sample-type/{id}
   * @secure
   */
  export namespace SampleTypeControllerRemove {
    export type RequestParams = {
      /** SampleTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sgDryMethod
   * @name SgDryMethodControllerCreate
   * @summary Create a new sgDryMethod
   * @request POST:/api/v1/sg-dry-method
   * @secure
   */
  export namespace SgDryMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSgDryMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SgDryMethod;
  }

  /**
   * No description
   * @tags sgDryMethod
   * @name SgDryMethodControllerFindAll
   * @summary Get all sgDryMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sg-dry-method
   * @secure
   */
  export namespace SgDryMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SgDryMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SgDryMethod[];
    };
  }

  /**
   * No description
   * @tags sgDryMethod
   * @name SgDryMethodControllerFindOne
   * @summary Get a sgDryMethod by id
   * @request GET:/api/v1/sg-dry-method/{id}
   * @secure
   */
  export namespace SgDryMethodControllerFindOne {
    export type RequestParams = {
      /** SgDryMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SgDryMethod;
  }

  /**
   * No description
   * @tags sgDryMethod
   * @name SgDryMethodControllerUpdate
   * @summary Update a sgDryMethod
   * @request PUT:/api/v1/sg-dry-method/{id}
   * @secure
   */
  export namespace SgDryMethodControllerUpdate {
    export type RequestParams = {
      /** SgDryMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSgDryMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SgDryMethod;
  }

  /**
   * No description
   * @tags sgDryMethod
   * @name SgDryMethodControllerRemove
   * @summary Delete a sgDryMethod
   * @request DELETE:/api/v1/sg-dry-method/{id}
   * @secure
   */
  export namespace SgDryMethodControllerRemove {
    export type RequestParams = {
      /** SgDryMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sgMethod
   * @name SgMethodControllerCreate
   * @summary Create a new sgMethod
   * @request POST:/api/v1/sg-method
   * @secure
   */
  export namespace SgMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSgMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SgMethod;
  }

  /**
   * No description
   * @tags sgMethod
   * @name SgMethodControllerFindAll
   * @summary Get all sgMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sg-method
   * @secure
   */
  export namespace SgMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SgMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SgMethod[];
    };
  }

  /**
   * No description
   * @tags sgMethod
   * @name SgMethodControllerFindOne
   * @summary Get a sgMethod by id
   * @request GET:/api/v1/sg-method/{id}
   * @secure
   */
  export namespace SgMethodControllerFindOne {
    export type RequestParams = {
      /** SgMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SgMethod;
  }

  /**
   * No description
   * @tags sgMethod
   * @name SgMethodControllerUpdate
   * @summary Update a sgMethod
   * @request PUT:/api/v1/sg-method/{id}
   * @secure
   */
  export namespace SgMethodControllerUpdate {
    export type RequestParams = {
      /** SgMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSgMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SgMethod;
  }

  /**
   * No description
   * @tags sgMethod
   * @name SgMethodControllerRemove
   * @summary Delete a sgMethod
   * @request DELETE:/api/v1/sg-method/{id}
   * @secure
   */
  export namespace SgMethodControllerRemove {
    export type RequestParams = {
      /** SgMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags shearAspect
   * @name ShearAspectControllerCreate
   * @summary Create a new shearAspect
   * @request POST:/api/v1/shear-aspect
   * @secure
   */
  export namespace ShearAspectControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateShearAspectDto;
    export type RequestHeaders = {};
    export type ResponseBody = ShearAspect;
  }

  /**
   * No description
   * @tags shearAspect
   * @name ShearAspectControllerFindAll
   * @summary Get all shearAspects with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/shear-aspect
   * @secure
   */
  export namespace ShearAspectControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ShearAspectControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ShearAspect[];
    };
  }

  /**
   * No description
   * @tags shearAspect
   * @name ShearAspectControllerFindOne
   * @summary Get a shearAspect by id
   * @request GET:/api/v1/shear-aspect/{id}
   * @secure
   */
  export namespace ShearAspectControllerFindOne {
    export type RequestParams = {
      /** ShearAspectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ShearAspect;
  }

  /**
   * No description
   * @tags shearAspect
   * @name ShearAspectControllerUpdate
   * @summary Update a shearAspect
   * @request PUT:/api/v1/shear-aspect/{id}
   * @secure
   */
  export namespace ShearAspectControllerUpdate {
    export type RequestParams = {
      /** ShearAspectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateShearAspectDto;
    export type RequestHeaders = {};
    export type ResponseBody = ShearAspect;
  }

  /**
   * No description
   * @tags shearAspect
   * @name ShearAspectControllerRemove
   * @summary Delete a shearAspect
   * @request DELETE:/api/v1/shear-aspect/{id}
   * @secure
   */
  export namespace ShearAspectControllerRemove {
    export type RequestParams = {
      /** ShearAspectId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags shift
   * @name ShiftControllerCreate
   * @summary Create a new shift
   * @request POST:/api/v1/shift
   * @secure
   */
  export namespace ShiftControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateShiftDto;
    export type RequestHeaders = {};
    export type ResponseBody = Shift;
  }

  /**
   * No description
   * @tags shift
   * @name ShiftControllerFindAll
   * @summary Get all shifts with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/shift
   * @secure
   */
  export namespace ShiftControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ShiftControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Shift[];
    };
  }

  /**
   * No description
   * @tags shift
   * @name ShiftControllerFindOne
   * @summary Get a shift by id
   * @request GET:/api/v1/shift/{id}
   * @secure
   */
  export namespace ShiftControllerFindOne {
    export type RequestParams = {
      /** ShiftId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Shift;
  }

  /**
   * No description
   * @tags shift
   * @name ShiftControllerUpdate
   * @summary Update a shift
   * @request PUT:/api/v1/shift/{id}
   * @secure
   */
  export namespace ShiftControllerUpdate {
    export type RequestParams = {
      /** ShiftId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateShiftDto;
    export type RequestHeaders = {};
    export type ResponseBody = Shift;
  }

  /**
   * No description
   * @tags shift
   * @name ShiftControllerRemove
   * @summary Delete a shift
   * @request DELETE:/api/v1/shift/{id}
   * @secure
   */
  export namespace ShiftControllerRemove {
    export type RequestParams = {
      /** ShiftId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags siteMonitoringType
   * @name SiteMonitoringTypeControllerCreate
   * @summary Create a new siteMonitoringType
   * @request POST:/api/v1/site-monitoring-type
   * @secure
   */
  export namespace SiteMonitoringTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSiteMonitoringTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SiteMonitoringType;
  }

  /**
   * No description
   * @tags siteMonitoringType
   * @name SiteMonitoringTypeControllerFindAll
   * @summary Get all siteMonitoringTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/site-monitoring-type
   * @secure
   */
  export namespace SiteMonitoringTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SiteMonitoringTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SiteMonitoringType[];
    };
  }

  /**
   * No description
   * @tags siteMonitoringType
   * @name SiteMonitoringTypeControllerFindOne
   * @summary Get a siteMonitoringType by id
   * @request GET:/api/v1/site-monitoring-type/{id}
   * @secure
   */
  export namespace SiteMonitoringTypeControllerFindOne {
    export type RequestParams = {
      /** SiteMonitoringTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SiteMonitoringType;
  }

  /**
   * No description
   * @tags siteMonitoringType
   * @name SiteMonitoringTypeControllerUpdate
   * @summary Update a siteMonitoringType
   * @request PUT:/api/v1/site-monitoring-type/{id}
   * @secure
   */
  export namespace SiteMonitoringTypeControllerUpdate {
    export type RequestParams = {
      /** SiteMonitoringTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSiteMonitoringTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = SiteMonitoringType;
  }

  /**
   * No description
   * @tags siteMonitoringType
   * @name SiteMonitoringTypeControllerRemove
   * @summary Delete a siteMonitoringType
   * @request DELETE:/api/v1/site-monitoring-type/{id}
   * @secure
   */
  export namespace SiteMonitoringTypeControllerRemove {
    export type RequestParams = {
      /** SiteMonitoringTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags sitePrep
   * @name SitePrepControllerCreate
   * @summary Create a new sitePrep
   * @request POST:/api/v1/site-prep
   * @secure
   */
  export namespace SitePrepControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSitePrepDto;
    export type RequestHeaders = {};
    export type ResponseBody = SitePrep;
  }

  /**
   * No description
   * @tags sitePrep
   * @name SitePrepControllerFindAll
   * @summary Get all sitePreps with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/site-prep
   * @secure
   */
  export namespace SitePrepControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SitePrepControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SitePrep[];
    };
  }

  /**
   * No description
   * @tags sitePrep
   * @name SitePrepControllerFindOne
   * @summary Get a sitePrep by id
   * @request GET:/api/v1/site-prep/{id}
   * @secure
   */
  export namespace SitePrepControllerFindOne {
    export type RequestParams = {
      /** SitePrepId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SitePrep;
  }

  /**
   * No description
   * @tags sitePrep
   * @name SitePrepControllerUpdate
   * @summary Update a sitePrep
   * @request PUT:/api/v1/site-prep/{id}
   * @secure
   */
  export namespace SitePrepControllerUpdate {
    export type RequestParams = {
      /** SitePrepId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSitePrepDto;
    export type RequestHeaders = {};
    export type ResponseBody = SitePrep;
  }

  /**
   * No description
   * @tags sitePrep
   * @name SitePrepControllerRemove
   * @summary Delete a sitePrep
   * @request DELETE:/api/v1/site-prep/{id}
   * @secure
   */
  export namespace SitePrepControllerRemove {
    export type RequestParams = {
      /** SitePrepId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags soilHorizon
   * @name SoilHorizonControllerCreate
   * @summary Create a new soilHorizon
   * @request POST:/api/v1/soil-horizon
   * @secure
   */
  export namespace SoilHorizonControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSoilHorizonDto;
    export type RequestHeaders = {};
    export type ResponseBody = SoilHorizon;
  }

  /**
   * No description
   * @tags soilHorizon
   * @name SoilHorizonControllerFindAll
   * @summary Get all soilHorizons with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/soil-horizon
   * @secure
   */
  export namespace SoilHorizonControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SoilHorizonControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SoilHorizon[];
    };
  }

  /**
   * No description
   * @tags soilHorizon
   * @name SoilHorizonControllerFindOne
   * @summary Get a soilHorizon by id
   * @request GET:/api/v1/soil-horizon/{id}
   * @secure
   */
  export namespace SoilHorizonControllerFindOne {
    export type RequestParams = {
      /** SoilHorizonId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SoilHorizon;
  }

  /**
   * No description
   * @tags soilHorizon
   * @name SoilHorizonControllerUpdate
   * @summary Update a soilHorizon
   * @request PUT:/api/v1/soil-horizon/{id}
   * @secure
   */
  export namespace SoilHorizonControllerUpdate {
    export type RequestParams = {
      /** SoilHorizonId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSoilHorizonDto;
    export type RequestHeaders = {};
    export type ResponseBody = SoilHorizon;
  }

  /**
   * No description
   * @tags soilHorizon
   * @name SoilHorizonControllerRemove
   * @summary Delete a soilHorizon
   * @request DELETE:/api/v1/soil-horizon/{id}
   * @secure
   */
  export namespace SoilHorizonControllerRemove {
    export type RequestParams = {
      /** SoilHorizonId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags standardSampleSourceType
   * @name StandardSampleSourceTypeControllerCreate
   * @summary Create a new standardSampleSourceType
   * @request POST:/api/v1/standard-sample-source-type
   * @secure
   */
  export namespace StandardSampleSourceTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStandardSampleSourceTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSampleSourceType;
  }

  /**
   * No description
   * @tags standardSampleSourceType
   * @name StandardSampleSourceTypeControllerFindAll
   * @summary Get all standardSampleSourceTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/standard-sample-source-type
   * @secure
   */
  export namespace StandardSampleSourceTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StandardSampleSourceTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StandardSampleSourceType[];
    };
  }

  /**
   * No description
   * @tags standardSampleSourceType
   * @name StandardSampleSourceTypeControllerFindOne
   * @summary Get a standardSampleSourceType by id
   * @request GET:/api/v1/standard-sample-source-type/{id}
   * @secure
   */
  export namespace StandardSampleSourceTypeControllerFindOne {
    export type RequestParams = {
      /** StandardSampleSourceTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSampleSourceType;
  }

  /**
   * No description
   * @tags standardSampleSourceType
   * @name StandardSampleSourceTypeControllerUpdate
   * @summary Update a standardSampleSourceType
   * @request PUT:/api/v1/standard-sample-source-type/{id}
   * @secure
   */
  export namespace StandardSampleSourceTypeControllerUpdate {
    export type RequestParams = {
      /** StandardSampleSourceTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStandardSampleSourceTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StandardSampleSourceType;
  }

  /**
   * No description
   * @tags standardSampleSourceType
   * @name StandardSampleSourceTypeControllerRemove
   * @summary Delete a standardSampleSourceType
   * @request DELETE:/api/v1/standard-sample-source-type/{id}
   * @secure
   */
  export namespace StandardSampleSourceTypeControllerRemove {
    export type RequestParams = {
      /** StandardSampleSourceTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags storageActivity
   * @name StorageActivityControllerCreate
   * @summary Create a new storageActivity
   * @request POST:/api/v1/storage-activity
   * @secure
   */
  export namespace StorageActivityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStorageActivityDto;
    export type RequestHeaders = {};
    export type ResponseBody = StorageActivity;
  }

  /**
   * No description
   * @tags storageActivity
   * @name StorageActivityControllerFindAll
   * @summary Get all storageActivitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/storage-activity
   * @secure
   */
  export namespace StorageActivityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StorageActivityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StorageActivity[];
    };
  }

  /**
   * No description
   * @tags storageActivity
   * @name StorageActivityControllerFindOne
   * @summary Get a storageActivity by id
   * @request GET:/api/v1/storage-activity/{id}
   * @secure
   */
  export namespace StorageActivityControllerFindOne {
    export type RequestParams = {
      /** StorageActivityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StorageActivity;
  }

  /**
   * No description
   * @tags storageActivity
   * @name StorageActivityControllerUpdate
   * @summary Update a storageActivity
   * @request PUT:/api/v1/storage-activity/{id}
   * @secure
   */
  export namespace StorageActivityControllerUpdate {
    export type RequestParams = {
      /** StorageActivityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStorageActivityDto;
    export type RequestHeaders = {};
    export type ResponseBody = StorageActivity;
  }

  /**
   * No description
   * @tags storageActivity
   * @name StorageActivityControllerRemove
   * @summary Delete a storageActivity
   * @request DELETE:/api/v1/storage-activity/{id}
   * @secure
   */
  export namespace StorageActivityControllerRemove {
    export type RequestParams = {
      /** StorageActivityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags storageLocation
   * @name StorageLocationControllerCreate
   * @summary Create a new storageLocation
   * @request POST:/api/v1/storage-location
   * @secure
   */
  export namespace StorageLocationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStorageLocationDto;
    export type RequestHeaders = {};
    export type ResponseBody = StorageLocation;
  }

  /**
   * No description
   * @tags storageLocation
   * @name StorageLocationControllerFindAll
   * @summary Get all storageLocations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/storage-location
   * @secure
   */
  export namespace StorageLocationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StorageLocationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StorageLocation[];
    };
  }

  /**
   * No description
   * @tags storageLocation
   * @name StorageLocationControllerFindOne
   * @summary Get a storageLocation by id
   * @request GET:/api/v1/storage-location/{id}
   * @secure
   */
  export namespace StorageLocationControllerFindOne {
    export type RequestParams = {
      /** StorageLocationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StorageLocation;
  }

  /**
   * No description
   * @tags storageLocation
   * @name StorageLocationControllerUpdate
   * @summary Update a storageLocation
   * @request PUT:/api/v1/storage-location/{id}
   * @secure
   */
  export namespace StorageLocationControllerUpdate {
    export type RequestParams = {
      /** StorageLocationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStorageLocationDto;
    export type RequestHeaders = {};
    export type ResponseBody = StorageLocation;
  }

  /**
   * No description
   * @tags storageLocation
   * @name StorageLocationControllerRemove
   * @summary Delete a storageLocation
   * @request DELETE:/api/v1/storage-location/{id}
   * @secure
   */
  export namespace StorageLocationControllerRemove {
    export type RequestParams = {
      /** StorageLocationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags stratigraphy
   * @name StratigraphyControllerCreate
   * @summary Create a new stratigraphy
   * @request POST:/api/v1/stratigraphy
   * @secure
   */
  export namespace StratigraphyControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStratigraphyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Stratigraphy;
  }

  /**
   * No description
   * @tags stratigraphy
   * @name StratigraphyControllerFindAll
   * @summary Get all stratigraphys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/stratigraphy
   * @secure
   */
  export namespace StratigraphyControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StratigraphyControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Stratigraphy[];
    };
  }

  /**
   * No description
   * @tags stratigraphy
   * @name StratigraphyControllerFindOne
   * @summary Get a stratigraphy by id
   * @request GET:/api/v1/stratigraphy/{id}
   * @secure
   */
  export namespace StratigraphyControllerFindOne {
    export type RequestParams = {
      /** StratigraphyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Stratigraphy;
  }

  /**
   * No description
   * @tags stratigraphy
   * @name StratigraphyControllerUpdate
   * @summary Update a stratigraphy
   * @request PUT:/api/v1/stratigraphy/{id}
   * @secure
   */
  export namespace StratigraphyControllerUpdate {
    export type RequestParams = {
      /** StratigraphyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStratigraphyDto;
    export type RequestHeaders = {};
    export type ResponseBody = Stratigraphy;
  }

  /**
   * No description
   * @tags stratigraphy
   * @name StratigraphyControllerRemove
   * @summary Delete a stratigraphy
   * @request DELETE:/api/v1/stratigraphy/{id}
   * @secure
   */
  export namespace StratigraphyControllerRemove {
    export type RequestParams = {
      /** StratigraphyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structAngleSet
   * @name StructAngleSetControllerCreate
   * @summary Create a new structAngleSet
   * @request POST:/api/v1/struct-angle-set
   * @secure
   */
  export namespace StructAngleSetControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructAngleSetDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructAngleSet;
  }

  /**
   * No description
   * @tags structAngleSet
   * @name StructAngleSetControllerFindAll
   * @summary Get all structAngleSets with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-angle-set
   * @secure
   */
  export namespace StructAngleSetControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructAngleSetControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructAngleSet[];
    };
  }

  /**
   * No description
   * @tags structAngleSet
   * @name StructAngleSetControllerFindOne
   * @summary Get a structAngleSet by id
   * @request GET:/api/v1/struct-angle-set/{id}
   * @secure
   */
  export namespace StructAngleSetControllerFindOne {
    export type RequestParams = {
      /** StructAngleSetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructAngleSet;
  }

  /**
   * No description
   * @tags structAngleSet
   * @name StructAngleSetControllerUpdate
   * @summary Update a structAngleSet
   * @request PUT:/api/v1/struct-angle-set/{id}
   * @secure
   */
  export namespace StructAngleSetControllerUpdate {
    export type RequestParams = {
      /** StructAngleSetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructAngleSetDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructAngleSet;
  }

  /**
   * No description
   * @tags structAngleSet
   * @name StructAngleSetControllerRemove
   * @summary Delete a structAngleSet
   * @request DELETE:/api/v1/struct-angle-set/{id}
   * @secure
   */
  export namespace StructAngleSetControllerRemove {
    export type RequestParams = {
      /** StructAngleSetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structClass
   * @name StructClassControllerCreate
   * @summary Create a new structClass
   * @request POST:/api/v1/struct-class
   * @secure
   */
  export namespace StructClassControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructClassDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructClass;
  }

  /**
   * No description
   * @tags structClass
   * @name StructClassControllerFindAll
   * @summary Get all structClasss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-class
   * @secure
   */
  export namespace StructClassControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructClassControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructClass[];
    };
  }

  /**
   * No description
   * @tags structClass
   * @name StructClassControllerFindOne
   * @summary Get a structClass by id
   * @request GET:/api/v1/struct-class/{id}
   * @secure
   */
  export namespace StructClassControllerFindOne {
    export type RequestParams = {
      /** StructClassId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructClass;
  }

  /**
   * No description
   * @tags structClass
   * @name StructClassControllerUpdate
   * @summary Update a structClass
   * @request PUT:/api/v1/struct-class/{id}
   * @secure
   */
  export namespace StructClassControllerUpdate {
    export type RequestParams = {
      /** StructClassId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructClassDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructClass;
  }

  /**
   * No description
   * @tags structClass
   * @name StructClassControllerRemove
   * @summary Delete a structClass
   * @request DELETE:/api/v1/struct-class/{id}
   * @secure
   */
  export namespace StructClassControllerRemove {
    export type RequestParams = {
      /** StructClassId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structContinuity
   * @name StructContinuityControllerCreate
   * @summary Create a new structContinuity
   * @request POST:/api/v1/struct-continuity
   * @secure
   */
  export namespace StructContinuityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructContinuityDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructContinuity;
  }

  /**
   * No description
   * @tags structContinuity
   * @name StructContinuityControllerFindAll
   * @summary Get all structContinuitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-continuity
   * @secure
   */
  export namespace StructContinuityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructContinuityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructContinuity[];
    };
  }

  /**
   * No description
   * @tags structContinuity
   * @name StructContinuityControllerFindOne
   * @summary Get a structContinuity by id
   * @request GET:/api/v1/struct-continuity/{id}
   * @secure
   */
  export namespace StructContinuityControllerFindOne {
    export type RequestParams = {
      /** StructContinuityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructContinuity;
  }

  /**
   * No description
   * @tags structContinuity
   * @name StructContinuityControllerUpdate
   * @summary Update a structContinuity
   * @request PUT:/api/v1/struct-continuity/{id}
   * @secure
   */
  export namespace StructContinuityControllerUpdate {
    export type RequestParams = {
      /** StructContinuityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructContinuityDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructContinuity;
  }

  /**
   * No description
   * @tags structContinuity
   * @name StructContinuityControllerRemove
   * @summary Delete a structContinuity
   * @request DELETE:/api/v1/struct-continuity/{id}
   * @secure
   */
  export namespace StructContinuityControllerRemove {
    export type RequestParams = {
      /** StructContinuityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structFillTexture
   * @name StructFillTextureControllerCreate
   * @summary Create a new structFillTexture
   * @request POST:/api/v1/struct-fill-texture
   * @secure
   */
  export namespace StructFillTextureControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructFillTextureDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillTexture;
  }

  /**
   * No description
   * @tags structFillTexture
   * @name StructFillTextureControllerFindAll
   * @summary Get all structFillTextures with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-fill-texture
   * @secure
   */
  export namespace StructFillTextureControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructFillTextureControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructFillTexture[];
    };
  }

  /**
   * No description
   * @tags structFillTexture
   * @name StructFillTextureControllerFindOne
   * @summary Get a structFillTexture by id
   * @request GET:/api/v1/struct-fill-texture/{id}
   * @secure
   */
  export namespace StructFillTextureControllerFindOne {
    export type RequestParams = {
      /** StructFillTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillTexture;
  }

  /**
   * No description
   * @tags structFillTexture
   * @name StructFillTextureControllerUpdate
   * @summary Update a structFillTexture
   * @request PUT:/api/v1/struct-fill-texture/{id}
   * @secure
   */
  export namespace StructFillTextureControllerUpdate {
    export type RequestParams = {
      /** StructFillTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructFillTextureDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillTexture;
  }

  /**
   * No description
   * @tags structFillTexture
   * @name StructFillTextureControllerRemove
   * @summary Delete a structFillTexture
   * @request DELETE:/api/v1/struct-fill-texture/{id}
   * @secure
   */
  export namespace StructFillTextureControllerRemove {
    export type RequestParams = {
      /** StructFillTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structFillThickness
   * @name StructFillThicknessControllerCreate
   * @summary Create a new structFillThickness
   * @request POST:/api/v1/struct-fill-thickness
   * @secure
   */
  export namespace StructFillThicknessControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructFillThicknessDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillThickness;
  }

  /**
   * No description
   * @tags structFillThickness
   * @name StructFillThicknessControllerFindAll
   * @summary Get all structFillThicknesss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-fill-thickness
   * @secure
   */
  export namespace StructFillThicknessControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructFillThicknessControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructFillThickness[];
    };
  }

  /**
   * No description
   * @tags structFillThickness
   * @name StructFillThicknessControllerFindOne
   * @summary Get a structFillThickness by id
   * @request GET:/api/v1/struct-fill-thickness/{id}
   * @secure
   */
  export namespace StructFillThicknessControllerFindOne {
    export type RequestParams = {
      /** StructFillThicknessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillThickness;
  }

  /**
   * No description
   * @tags structFillThickness
   * @name StructFillThicknessControllerUpdate
   * @summary Update a structFillThickness
   * @request PUT:/api/v1/struct-fill-thickness/{id}
   * @secure
   */
  export namespace StructFillThicknessControllerUpdate {
    export type RequestParams = {
      /** StructFillThicknessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructFillThicknessDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillThickness;
  }

  /**
   * No description
   * @tags structFillThickness
   * @name StructFillThicknessControllerRemove
   * @summary Delete a structFillThickness
   * @request DELETE:/api/v1/struct-fill-thickness/{id}
   * @secure
   */
  export namespace StructFillThicknessControllerRemove {
    export type RequestParams = {
      /** StructFillThicknessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structFillType
   * @name StructFillTypeControllerCreate
   * @summary Create a new structFillType
   * @request POST:/api/v1/struct-fill-type
   * @secure
   */
  export namespace StructFillTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructFillTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillType;
  }

  /**
   * No description
   * @tags structFillType
   * @name StructFillTypeControllerFindAll
   * @summary Get all structFillTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-fill-type
   * @secure
   */
  export namespace StructFillTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructFillTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructFillType[];
    };
  }

  /**
   * No description
   * @tags structFillType
   * @name StructFillTypeControllerFindOne
   * @summary Get a structFillType by id
   * @request GET:/api/v1/struct-fill-type/{id}
   * @secure
   */
  export namespace StructFillTypeControllerFindOne {
    export type RequestParams = {
      /** StructFillTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillType;
  }

  /**
   * No description
   * @tags structFillType
   * @name StructFillTypeControllerUpdate
   * @summary Update a structFillType
   * @request PUT:/api/v1/struct-fill-type/{id}
   * @secure
   */
  export namespace StructFillTypeControllerUpdate {
    export type RequestParams = {
      /** StructFillTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructFillTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructFillType;
  }

  /**
   * No description
   * @tags structFillType
   * @name StructFillTypeControllerRemove
   * @summary Delete a structFillType
   * @request DELETE:/api/v1/struct-fill-type/{id}
   * @secure
   */
  export namespace StructFillTypeControllerRemove {
    export type RequestParams = {
      /** StructFillTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structLineationType
   * @name StructLineationTypeControllerCreate
   * @summary Create a new structLineationType
   * @request POST:/api/v1/struct-lineation-type
   * @secure
   */
  export namespace StructLineationTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructLineationTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructLineationType;
  }

  /**
   * No description
   * @tags structLineationType
   * @name StructLineationTypeControllerFindAll
   * @summary Get all structLineationTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-lineation-type
   * @secure
   */
  export namespace StructLineationTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructLineationTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructLineationType[];
    };
  }

  /**
   * No description
   * @tags structLineationType
   * @name StructLineationTypeControllerFindOne
   * @summary Get a structLineationType by id
   * @request GET:/api/v1/struct-lineation-type/{id}
   * @secure
   */
  export namespace StructLineationTypeControllerFindOne {
    export type RequestParams = {
      /** StructLineationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructLineationType;
  }

  /**
   * No description
   * @tags structLineationType
   * @name StructLineationTypeControllerUpdate
   * @summary Update a structLineationType
   * @request PUT:/api/v1/struct-lineation-type/{id}
   * @secure
   */
  export namespace StructLineationTypeControllerUpdate {
    export type RequestParams = {
      /** StructLineationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructLineationTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructLineationType;
  }

  /**
   * No description
   * @tags structLineationType
   * @name StructLineationTypeControllerRemove
   * @summary Delete a structLineationType
   * @request DELETE:/api/v1/struct-lineation-type/{id}
   * @secure
   */
  export namespace StructLineationTypeControllerRemove {
    export type RequestParams = {
      /** StructLineationTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structPlaneType
   * @name StructPlaneTypeControllerCreate
   * @summary Create a new structPlaneType
   * @request POST:/api/v1/struct-plane-type
   * @secure
   */
  export namespace StructPlaneTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructPlaneTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructPlaneType;
  }

  /**
   * No description
   * @tags structPlaneType
   * @name StructPlaneTypeControllerFindAll
   * @summary Get all structPlaneTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-plane-type
   * @secure
   */
  export namespace StructPlaneTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructPlaneTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructPlaneType[];
    };
  }

  /**
   * No description
   * @tags structPlaneType
   * @name StructPlaneTypeControllerFindOne
   * @summary Get a structPlaneType by id
   * @request GET:/api/v1/struct-plane-type/{id}
   * @secure
   */
  export namespace StructPlaneTypeControllerFindOne {
    export type RequestParams = {
      /** StructPlaneTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructPlaneType;
  }

  /**
   * No description
   * @tags structPlaneType
   * @name StructPlaneTypeControllerUpdate
   * @summary Update a structPlaneType
   * @request PUT:/api/v1/struct-plane-type/{id}
   * @secure
   */
  export namespace StructPlaneTypeControllerUpdate {
    export type RequestParams = {
      /** StructPlaneTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructPlaneTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructPlaneType;
  }

  /**
   * No description
   * @tags structPlaneType
   * @name StructPlaneTypeControllerRemove
   * @summary Delete a structPlaneType
   * @request DELETE:/api/v1/struct-plane-type/{id}
   * @secure
   */
  export namespace StructPlaneTypeControllerRemove {
    export type RequestParams = {
      /** StructPlaneTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structPtMethod
   * @name StructPtMethodControllerCreate
   * @summary Create a new structPtMethod
   * @request POST:/api/v1/struct-pt-method
   * @secure
   */
  export namespace StructPtMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructPtMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructPtMethod;
  }

  /**
   * No description
   * @tags structPtMethod
   * @name StructPtMethodControllerFindAll
   * @summary Get all structPtMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-pt-method
   * @secure
   */
  export namespace StructPtMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructPtMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructPtMethod[];
    };
  }

  /**
   * No description
   * @tags structPtMethod
   * @name StructPtMethodControllerFindOne
   * @summary Get a structPtMethod by id
   * @request GET:/api/v1/struct-pt-method/{id}
   * @secure
   */
  export namespace StructPtMethodControllerFindOne {
    export type RequestParams = {
      /** StructPtMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructPtMethod;
  }

  /**
   * No description
   * @tags structPtMethod
   * @name StructPtMethodControllerUpdate
   * @summary Update a structPtMethod
   * @request PUT:/api/v1/struct-pt-method/{id}
   * @secure
   */
  export namespace StructPtMethodControllerUpdate {
    export type RequestParams = {
      /** StructPtMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructPtMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructPtMethod;
  }

  /**
   * No description
   * @tags structPtMethod
   * @name StructPtMethodControllerRemove
   * @summary Delete a structPtMethod
   * @request DELETE:/api/v1/struct-pt-method/{id}
   * @secure
   */
  export namespace StructPtMethodControllerRemove {
    export type RequestParams = {
      /** StructPtMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structPtQuality
   * @name StructPtQualityControllerCreate
   * @summary Create a new structPtQuality
   * @request POST:/api/v1/struct-pt-quality
   * @secure
   */
  export namespace StructPtQualityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructPtQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructPtQuality;
  }

  /**
   * No description
   * @tags structPtQuality
   * @name StructPtQualityControllerFindAll
   * @summary Get all structPtQualitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-pt-quality
   * @secure
   */
  export namespace StructPtQualityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructPtQualityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructPtQuality[];
    };
  }

  /**
   * No description
   * @tags structPtQuality
   * @name StructPtQualityControllerFindOne
   * @summary Get a structPtQuality by id
   * @request GET:/api/v1/struct-pt-quality/{id}
   * @secure
   */
  export namespace StructPtQualityControllerFindOne {
    export type RequestParams = {
      /** StructPtQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructPtQuality;
  }

  /**
   * No description
   * @tags structPtQuality
   * @name StructPtQualityControllerUpdate
   * @summary Update a structPtQuality
   * @request PUT:/api/v1/struct-pt-quality/{id}
   * @secure
   */
  export namespace StructPtQualityControllerUpdate {
    export type RequestParams = {
      /** StructPtQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructPtQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructPtQuality;
  }

  /**
   * No description
   * @tags structPtQuality
   * @name StructPtQualityControllerRemove
   * @summary Delete a structPtQuality
   * @request DELETE:/api/v1/struct-pt-quality/{id}
   * @secure
   */
  export namespace StructPtQualityControllerRemove {
    export type RequestParams = {
      /** StructPtQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structRoughness
   * @name StructRoughnessControllerCreate
   * @summary Create a new structRoughness
   * @request POST:/api/v1/struct-roughness
   * @secure
   */
  export namespace StructRoughnessControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructRoughnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructRoughness;
  }

  /**
   * No description
   * @tags structRoughness
   * @name StructRoughnessControllerFindAll
   * @summary Get all structRoughnesss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-roughness
   * @secure
   */
  export namespace StructRoughnessControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructRoughnessControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructRoughness[];
    };
  }

  /**
   * No description
   * @tags structRoughness
   * @name StructRoughnessControllerFindOne
   * @summary Get a structRoughness by id
   * @request GET:/api/v1/struct-roughness/{id}
   * @secure
   */
  export namespace StructRoughnessControllerFindOne {
    export type RequestParams = {
      /** StructRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructRoughness;
  }

  /**
   * No description
   * @tags structRoughness
   * @name StructRoughnessControllerUpdate
   * @summary Update a structRoughness
   * @request PUT:/api/v1/struct-roughness/{id}
   * @secure
   */
  export namespace StructRoughnessControllerUpdate {
    export type RequestParams = {
      /** StructRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructRoughnessDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructRoughness;
  }

  /**
   * No description
   * @tags structRoughness
   * @name StructRoughnessControllerRemove
   * @summary Delete a structRoughness
   * @request DELETE:/api/v1/struct-roughness/{id}
   * @secure
   */
  export namespace StructRoughnessControllerRemove {
    export type RequestParams = {
      /** StructRoughnessId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structShape
   * @name StructShapeControllerCreate
   * @summary Create a new structShape
   * @request POST:/api/v1/struct-shape
   * @secure
   */
  export namespace StructShapeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructShapeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructShape;
  }

  /**
   * No description
   * @tags structShape
   * @name StructShapeControllerFindAll
   * @summary Get all structShapes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-shape
   * @secure
   */
  export namespace StructShapeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructShapeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructShape[];
    };
  }

  /**
   * No description
   * @tags structShape
   * @name StructShapeControllerFindOne
   * @summary Get a structShape by id
   * @request GET:/api/v1/struct-shape/{id}
   * @secure
   */
  export namespace StructShapeControllerFindOne {
    export type RequestParams = {
      /** StructShapeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructShape;
  }

  /**
   * No description
   * @tags structShape
   * @name StructShapeControllerUpdate
   * @summary Update a structShape
   * @request PUT:/api/v1/struct-shape/{id}
   * @secure
   */
  export namespace StructShapeControllerUpdate {
    export type RequestParams = {
      /** StructShapeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructShapeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructShape;
  }

  /**
   * No description
   * @tags structShape
   * @name StructShapeControllerRemove
   * @summary Delete a structShape
   * @request DELETE:/api/v1/struct-shape/{id}
   * @secure
   */
  export namespace StructShapeControllerRemove {
    export type RequestParams = {
      /** StructShapeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structSpacing
   * @name StructSpacingControllerCreate
   * @summary Create a new structSpacing
   * @request POST:/api/v1/struct-spacing
   * @secure
   */
  export namespace StructSpacingControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructSpacingDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructSpacing;
  }

  /**
   * No description
   * @tags structSpacing
   * @name StructSpacingControllerFindAll
   * @summary Get all structSpacings with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-spacing
   * @secure
   */
  export namespace StructSpacingControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructSpacingControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructSpacing[];
    };
  }

  /**
   * No description
   * @tags structSpacing
   * @name StructSpacingControllerFindOne
   * @summary Get a structSpacing by id
   * @request GET:/api/v1/struct-spacing/{id}
   * @secure
   */
  export namespace StructSpacingControllerFindOne {
    export type RequestParams = {
      /** StructSpacingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructSpacing;
  }

  /**
   * No description
   * @tags structSpacing
   * @name StructSpacingControllerUpdate
   * @summary Update a structSpacing
   * @request PUT:/api/v1/struct-spacing/{id}
   * @secure
   */
  export namespace StructSpacingControllerUpdate {
    export type RequestParams = {
      /** StructSpacingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructSpacingDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructSpacing;
  }

  /**
   * No description
   * @tags structSpacing
   * @name StructSpacingControllerRemove
   * @summary Delete a structSpacing
   * @request DELETE:/api/v1/struct-spacing/{id}
   * @secure
   */
  export namespace StructSpacingControllerRemove {
    export type RequestParams = {
      /** StructSpacingId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structType
   * @name StructTypeControllerCreate
   * @summary Create a new structType
   * @request POST:/api/v1/struct-type
   * @secure
   */
  export namespace StructTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructType;
  }

  /**
   * No description
   * @tags structType
   * @name StructTypeControllerFindAll
   * @summary Get all structTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-type
   * @secure
   */
  export namespace StructTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructType[];
    };
  }

  /**
   * No description
   * @tags structType
   * @name StructTypeControllerFindOne
   * @summary Get a structType by id
   * @request GET:/api/v1/struct-type/{id}
   * @secure
   */
  export namespace StructTypeControllerFindOne {
    export type RequestParams = {
      /** StructTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructType;
  }

  /**
   * No description
   * @tags structType
   * @name StructTypeControllerUpdate
   * @summary Update a structType
   * @request PUT:/api/v1/struct-type/{id}
   * @secure
   */
  export namespace StructTypeControllerUpdate {
    export type RequestParams = {
      /** StructTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructType;
  }

  /**
   * No description
   * @tags structType
   * @name StructTypeControllerRemove
   * @summary Delete a structType
   * @request DELETE:/api/v1/struct-type/{id}
   * @secure
   */
  export namespace StructTypeControllerRemove {
    export type RequestParams = {
      /** StructTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structWallContactType
   * @name StructWallContactTypeControllerCreate
   * @summary Create a new structWallContactType
   * @request POST:/api/v1/struct-wall-contact-type
   * @secure
   */
  export namespace StructWallContactTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructWallContactTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructWallContactType;
  }

  /**
   * No description
   * @tags structWallContactType
   * @name StructWallContactTypeControllerFindAll
   * @summary Get all structWallContactTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-wall-contact-type
   * @secure
   */
  export namespace StructWallContactTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructWallContactTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructWallContactType[];
    };
  }

  /**
   * No description
   * @tags structWallContactType
   * @name StructWallContactTypeControllerFindOne
   * @summary Get a structWallContactType by id
   * @request GET:/api/v1/struct-wall-contact-type/{id}
   * @secure
   */
  export namespace StructWallContactTypeControllerFindOne {
    export type RequestParams = {
      /** StructWallContactTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructWallContactType;
  }

  /**
   * No description
   * @tags structWallContactType
   * @name StructWallContactTypeControllerUpdate
   * @summary Update a structWallContactType
   * @request PUT:/api/v1/struct-wall-contact-type/{id}
   * @secure
   */
  export namespace StructWallContactTypeControllerUpdate {
    export type RequestParams = {
      /** StructWallContactTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructWallContactTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructWallContactType;
  }

  /**
   * No description
   * @tags structWallContactType
   * @name StructWallContactTypeControllerRemove
   * @summary Delete a structWallContactType
   * @request DELETE:/api/v1/struct-wall-contact-type/{id}
   * @secure
   */
  export namespace StructWallContactTypeControllerRemove {
    export type RequestParams = {
      /** StructWallContactTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structWallRockCompetency
   * @name StructWallRockCompetencyControllerCreate
   * @summary Create a new structWallRockCompetency
   * @request POST:/api/v1/struct-wall-rock-competency
   * @secure
   */
  export namespace StructWallRockCompetencyControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructWallRockCompetencyDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructWallRockCompetency;
  }

  /**
   * No description
   * @tags structWallRockCompetency
   * @name StructWallRockCompetencyControllerFindAll
   * @summary Get all structWallRockCompetencys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-wall-rock-competency
   * @secure
   */
  export namespace StructWallRockCompetencyControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructWallRockCompetencyControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructWallRockCompetency[];
    };
  }

  /**
   * No description
   * @tags structWallRockCompetency
   * @name StructWallRockCompetencyControllerFindOne
   * @summary Get a structWallRockCompetency by id
   * @request GET:/api/v1/struct-wall-rock-competency/{id}
   * @secure
   */
  export namespace StructWallRockCompetencyControllerFindOne {
    export type RequestParams = {
      /** StructWallRockCompetencyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructWallRockCompetency;
  }

  /**
   * No description
   * @tags structWallRockCompetency
   * @name StructWallRockCompetencyControllerUpdate
   * @summary Update a structWallRockCompetency
   * @request PUT:/api/v1/struct-wall-rock-competency/{id}
   * @secure
   */
  export namespace StructWallRockCompetencyControllerUpdate {
    export type RequestParams = {
      /** StructWallRockCompetencyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructWallRockCompetencyDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructWallRockCompetency;
  }

  /**
   * No description
   * @tags structWallRockCompetency
   * @name StructWallRockCompetencyControllerRemove
   * @summary Delete a structWallRockCompetency
   * @request DELETE:/api/v1/struct-wall-rock-competency/{id}
   * @secure
   */
  export namespace StructWallRockCompetencyControllerRemove {
    export type RequestParams = {
      /** StructWallRockCompetencyId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags structZone
   * @name StructZoneControllerCreate
   * @summary Create a new structZone
   * @request POST:/api/v1/struct-zone
   * @secure
   */
  export namespace StructZoneControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateStructZoneDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructZone;
  }

  /**
   * No description
   * @tags structZone
   * @name StructZoneControllerFindAll
   * @summary Get all structZones with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/struct-zone
   * @secure
   */
  export namespace StructZoneControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: StructZoneControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: StructZone[];
    };
  }

  /**
   * No description
   * @tags structZone
   * @name StructZoneControllerFindOne
   * @summary Get a structZone by id
   * @request GET:/api/v1/struct-zone/{id}
   * @secure
   */
  export namespace StructZoneControllerFindOne {
    export type RequestParams = {
      /** StructZoneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = StructZone;
  }

  /**
   * No description
   * @tags structZone
   * @name StructZoneControllerUpdate
   * @summary Update a structZone
   * @request PUT:/api/v1/struct-zone/{id}
   * @secure
   */
  export namespace StructZoneControllerUpdate {
    export type RequestParams = {
      /** StructZoneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateStructZoneDto;
    export type RequestHeaders = {};
    export type ResponseBody = StructZone;
  }

  /**
   * No description
   * @tags structZone
   * @name StructZoneControllerRemove
   * @summary Delete a structZone
   * @request DELETE:/api/v1/struct-zone/{id}
   * @secure
   */
  export namespace StructZoneControllerRemove {
    export type RequestParams = {
      /** StructZoneId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags subjRec
   * @name SubjRecControllerCreate
   * @summary Create a new subjRec
   * @request POST:/api/v1/subj-rec
   * @secure
   */
  export namespace SubjRecControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSubjRecDto;
    export type RequestHeaders = {};
    export type ResponseBody = SubjRec;
  }

  /**
   * No description
   * @tags subjRec
   * @name SubjRecControllerFindAll
   * @summary Get all subjRecs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/subj-rec
   * @secure
   */
  export namespace SubjRecControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SubjRecControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SubjRec[];
    };
  }

  /**
   * No description
   * @tags subjRec
   * @name SubjRecControllerFindOne
   * @summary Get a subjRec by id
   * @request GET:/api/v1/subj-rec/{id}
   * @secure
   */
  export namespace SubjRecControllerFindOne {
    export type RequestParams = {
      /** SubjRecId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SubjRec;
  }

  /**
   * No description
   * @tags subjRec
   * @name SubjRecControllerUpdate
   * @summary Update a subjRec
   * @request PUT:/api/v1/subj-rec/{id}
   * @secure
   */
  export namespace SubjRecControllerUpdate {
    export type RequestParams = {
      /** SubjRecId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSubjRecDto;
    export type RequestHeaders = {};
    export type ResponseBody = SubjRec;
  }

  /**
   * No description
   * @tags subjRec
   * @name SubjRecControllerRemove
   * @summary Delete a subjRec
   * @request DELETE:/api/v1/subj-rec/{id}
   * @secure
   */
  export namespace SubjRecControllerRemove {
    export type RequestParams = {
      /** SubjRecId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags surveyMethod
   * @name SurveyMethodControllerCreate
   * @summary Create a new surveyMethod
   * @request POST:/api/v1/survey-method
   * @secure
   */
  export namespace SurveyMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSurveyMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyMethod;
  }

  /**
   * No description
   * @tags surveyMethod
   * @name SurveyMethodControllerFindAll
   * @summary Get all surveyMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/survey-method
   * @secure
   */
  export namespace SurveyMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SurveyMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SurveyMethod[];
    };
  }

  /**
   * No description
   * @tags surveyMethod
   * @name SurveyMethodControllerFindOne
   * @summary Get a surveyMethod by id
   * @request GET:/api/v1/survey-method/{id}
   * @secure
   */
  export namespace SurveyMethodControllerFindOne {
    export type RequestParams = {
      /** SurveyMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyMethod;
  }

  /**
   * No description
   * @tags surveyMethod
   * @name SurveyMethodControllerUpdate
   * @summary Update a surveyMethod
   * @request PUT:/api/v1/survey-method/{id}
   * @secure
   */
  export namespace SurveyMethodControllerUpdate {
    export type RequestParams = {
      /** SurveyMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSurveyMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyMethod;
  }

  /**
   * No description
   * @tags surveyMethod
   * @name SurveyMethodControllerRemove
   * @summary Delete a surveyMethod
   * @request DELETE:/api/v1/survey-method/{id}
   * @secure
   */
  export namespace SurveyMethodControllerRemove {
    export type RequestParams = {
      /** SurveyMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags surveyReliability
   * @name SurveyReliabilityControllerCreate
   * @summary Create a new surveyReliability
   * @request POST:/api/v1/survey-reliability
   * @secure
   */
  export namespace SurveyReliabilityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSurveyReliabilityDto;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyReliability;
  }

  /**
   * No description
   * @tags surveyReliability
   * @name SurveyReliabilityControllerFindAll
   * @summary Get all surveyReliabilitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/survey-reliability
   * @secure
   */
  export namespace SurveyReliabilityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SurveyReliabilityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SurveyReliability[];
    };
  }

  /**
   * No description
   * @tags surveyReliability
   * @name SurveyReliabilityControllerFindOne
   * @summary Get a surveyReliability by id
   * @request GET:/api/v1/survey-reliability/{id}
   * @secure
   */
  export namespace SurveyReliabilityControllerFindOne {
    export type RequestParams = {
      /** SurveyReliabilityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyReliability;
  }

  /**
   * No description
   * @tags surveyReliability
   * @name SurveyReliabilityControllerUpdate
   * @summary Update a surveyReliability
   * @request PUT:/api/v1/survey-reliability/{id}
   * @secure
   */
  export namespace SurveyReliabilityControllerUpdate {
    export type RequestParams = {
      /** SurveyReliabilityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSurveyReliabilityDto;
    export type RequestHeaders = {};
    export type ResponseBody = SurveyReliability;
  }

  /**
   * No description
   * @tags surveyReliability
   * @name SurveyReliabilityControllerRemove
   * @summary Delete a surveyReliability
   * @request DELETE:/api/v1/survey-reliability/{id}
   * @secure
   */
  export namespace SurveyReliabilityControllerRemove {
    export type RequestParams = {
      /** SurveyReliabilityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags synchStatus
   * @name SynchStatusControllerCreate
   * @summary Create a new synchStatus
   * @request POST:/api/v1/synch-status
   * @secure
   */
  export namespace SynchStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSynchStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = SynchStatus;
  }

  /**
   * No description
   * @tags synchStatus
   * @name SynchStatusControllerFindAll
   * @summary Get all synchStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/synch-status
   * @secure
   */
  export namespace SynchStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SynchStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SynchStatus[];
    };
  }

  /**
   * No description
   * @tags synchStatus
   * @name SynchStatusControllerFindOne
   * @summary Get a synchStatus by id
   * @request GET:/api/v1/synch-status/{id}
   * @secure
   */
  export namespace SynchStatusControllerFindOne {
    export type RequestParams = {
      /** SynchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SynchStatus;
  }

  /**
   * No description
   * @tags synchStatus
   * @name SynchStatusControllerUpdate
   * @summary Update a synchStatus
   * @request PUT:/api/v1/synch-status/{id}
   * @secure
   */
  export namespace SynchStatusControllerUpdate {
    export type RequestParams = {
      /** SynchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSynchStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = SynchStatus;
  }

  /**
   * No description
   * @tags synchStatus
   * @name SynchStatusControllerRemove
   * @summary Delete a synchStatus
   * @request DELETE:/api/v1/synch-status/{id}
   * @secure
   */
  export namespace SynchStatusControllerRemove {
    export type RequestParams = {
      /** SynchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags targetCode
   * @name TargetCodeControllerCreate
   * @summary Create a new targetCode
   * @request POST:/api/v1/target-code
   * @secure
   */
  export namespace TargetCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTargetCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = TargetCode;
  }

  /**
   * No description
   * @tags targetCode
   * @name TargetCodeControllerFindAll
   * @summary Get all targetCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/target-code
   * @secure
   */
  export namespace TargetCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TargetCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: TargetCode[];
    };
  }

  /**
   * No description
   * @tags targetCode
   * @name TargetCodeControllerFindOne
   * @summary Get a targetCode by id
   * @request GET:/api/v1/target-code/{id}
   * @secure
   */
  export namespace TargetCodeControllerFindOne {
    export type RequestParams = {
      /** TargetCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TargetCode;
  }

  /**
   * No description
   * @tags targetCode
   * @name TargetCodeControllerUpdate
   * @summary Update a targetCode
   * @request PUT:/api/v1/target-code/{id}
   * @secure
   */
  export namespace TargetCodeControllerUpdate {
    export type RequestParams = {
      /** TargetCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTargetCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = TargetCode;
  }

  /**
   * No description
   * @tags targetCode
   * @name TargetCodeControllerRemove
   * @summary Delete a targetCode
   * @request DELETE:/api/v1/target-code/{id}
   * @secure
   */
  export namespace TargetCodeControllerRemove {
    export type RequestParams = {
      /** TargetCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags targetType
   * @name TargetTypeControllerCreate
   * @summary Create a new targetType
   * @request POST:/api/v1/target-type
   * @secure
   */
  export namespace TargetTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTargetTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = TargetType;
  }

  /**
   * No description
   * @tags targetType
   * @name TargetTypeControllerFindAll
   * @summary Get all targetTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/target-type
   * @secure
   */
  export namespace TargetTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TargetTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: TargetType[];
    };
  }

  /**
   * No description
   * @tags targetType
   * @name TargetTypeControllerFindOne
   * @summary Get a targetType by id
   * @request GET:/api/v1/target-type/{id}
   * @secure
   */
  export namespace TargetTypeControllerFindOne {
    export type RequestParams = {
      /** TargetTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TargetType;
  }

  /**
   * No description
   * @tags targetType
   * @name TargetTypeControllerUpdate
   * @summary Update a targetType
   * @request PUT:/api/v1/target-type/{id}
   * @secure
   */
  export namespace TargetTypeControllerUpdate {
    export type RequestParams = {
      /** TargetTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTargetTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = TargetType;
  }

  /**
   * No description
   * @tags targetType
   * @name TargetTypeControllerRemove
   * @summary Delete a targetType
   * @request DELETE:/api/v1/target-type/{id}
   * @secure
   */
  export namespace TargetTypeControllerRemove {
    export type RequestParams = {
      /** TargetTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags taskPriority
   * @name TaskPriorityControllerCreate
   * @summary Create a new taskPriority
   * @request POST:/api/v1/task-priority
   * @secure
   */
  export namespace TaskPriorityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTaskPriorityDto;
    export type RequestHeaders = {};
    export type ResponseBody = TaskPriority;
  }

  /**
   * No description
   * @tags taskPriority
   * @name TaskPriorityControllerFindAll
   * @summary Get all taskPrioritys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/task-priority
   * @secure
   */
  export namespace TaskPriorityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TaskPriorityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: TaskPriority[];
    };
  }

  /**
   * No description
   * @tags taskPriority
   * @name TaskPriorityControllerFindOne
   * @summary Get a taskPriority by id
   * @request GET:/api/v1/task-priority/{id}
   * @secure
   */
  export namespace TaskPriorityControllerFindOne {
    export type RequestParams = {
      /** TaskPriorityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TaskPriority;
  }

  /**
   * No description
   * @tags taskPriority
   * @name TaskPriorityControllerUpdate
   * @summary Update a taskPriority
   * @request PUT:/api/v1/task-priority/{id}
   * @secure
   */
  export namespace TaskPriorityControllerUpdate {
    export type RequestParams = {
      /** TaskPriorityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTaskPriorityDto;
    export type RequestHeaders = {};
    export type ResponseBody = TaskPriority;
  }

  /**
   * No description
   * @tags taskPriority
   * @name TaskPriorityControllerRemove
   * @summary Delete a taskPriority
   * @request DELETE:/api/v1/task-priority/{id}
   * @secure
   */
  export namespace TaskPriorityControllerRemove {
    export type RequestParams = {
      /** TaskPriorityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags taskStatus
   * @name TaskStatusControllerCreate
   * @summary Create a new taskStatus
   * @request POST:/api/v1/task-status
   * @secure
   */
  export namespace TaskStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTaskStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = TaskStatus;
  }

  /**
   * No description
   * @tags taskStatus
   * @name TaskStatusControllerFindAll
   * @summary Get all taskStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/task-status
   * @secure
   */
  export namespace TaskStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TaskStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: TaskStatus[];
    };
  }

  /**
   * No description
   * @tags taskStatus
   * @name TaskStatusControllerFindOne
   * @summary Get a taskStatus by id
   * @request GET:/api/v1/task-status/{id}
   * @secure
   */
  export namespace TaskStatusControllerFindOne {
    export type RequestParams = {
      /** TaskStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TaskStatus;
  }

  /**
   * No description
   * @tags taskStatus
   * @name TaskStatusControllerUpdate
   * @summary Update a taskStatus
   * @request PUT:/api/v1/task-status/{id}
   * @secure
   */
  export namespace TaskStatusControllerUpdate {
    export type RequestParams = {
      /** TaskStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTaskStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = TaskStatus;
  }

  /**
   * No description
   * @tags taskStatus
   * @name TaskStatusControllerRemove
   * @summary Delete a taskStatus
   * @request DELETE:/api/v1/task-status/{id}
   * @secure
   */
  export namespace TaskStatusControllerRemove {
    export type RequestParams = {
      /** TaskStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags taskType
   * @name TaskTypeControllerCreate
   * @summary Create a new taskType
   * @request POST:/api/v1/task-type
   * @secure
   */
  export namespace TaskTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTaskTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = TaskType;
  }

  /**
   * No description
   * @tags taskType
   * @name TaskTypeControllerFindAll
   * @summary Get all taskTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/task-type
   * @secure
   */
  export namespace TaskTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TaskTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: TaskType[];
    };
  }

  /**
   * No description
   * @tags taskType
   * @name TaskTypeControllerFindOne
   * @summary Get a taskType by id
   * @request GET:/api/v1/task-type/{id}
   * @secure
   */
  export namespace TaskTypeControllerFindOne {
    export type RequestParams = {
      /** TaskTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TaskType;
  }

  /**
   * No description
   * @tags taskType
   * @name TaskTypeControllerUpdate
   * @summary Update a taskType
   * @request PUT:/api/v1/task-type/{id}
   * @secure
   */
  export namespace TaskTypeControllerUpdate {
    export type RequestParams = {
      /** TaskTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTaskTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = TaskType;
  }

  /**
   * No description
   * @tags taskType
   * @name TaskTypeControllerRemove
   * @summary Delete a taskType
   * @request DELETE:/api/v1/task-type/{id}
   * @secure
   */
  export namespace TaskTypeControllerRemove {
    export type RequestParams = {
      /** TaskTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags tenementStatus
   * @name TenementStatusControllerCreate
   * @summary Create a new tenementStatus
   * @request POST:/api/v1/tenement-status
   * @secure
   */
  export namespace TenementStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTenementStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = TenementStatus;
  }

  /**
   * No description
   * @tags tenementStatus
   * @name TenementStatusControllerFindAll
   * @summary Get all tenementStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/tenement-status
   * @secure
   */
  export namespace TenementStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TenementStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: TenementStatus[];
    };
  }

  /**
   * No description
   * @tags tenementStatus
   * @name TenementStatusControllerFindOne
   * @summary Get a tenementStatus by id
   * @request GET:/api/v1/tenement-status/{id}
   * @secure
   */
  export namespace TenementStatusControllerFindOne {
    export type RequestParams = {
      /** TenementStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = TenementStatus;
  }

  /**
   * No description
   * @tags tenementStatus
   * @name TenementStatusControllerUpdate
   * @summary Update a tenementStatus
   * @request PUT:/api/v1/tenement-status/{id}
   * @secure
   */
  export namespace TenementStatusControllerUpdate {
    export type RequestParams = {
      /** TenementStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTenementStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = TenementStatus;
  }

  /**
   * No description
   * @tags tenementStatus
   * @name TenementStatusControllerRemove
   * @summary Delete a tenementStatus
   * @request DELETE:/api/v1/tenement-status/{id}
   * @secure
   */
  export namespace TenementStatusControllerRemove {
    export type RequestParams = {
      /** TenementStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags terrain
   * @name TerrainControllerCreate
   * @summary Create a new terrain
   * @request POST:/api/v1/terrain
   * @secure
   */
  export namespace TerrainControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTerrainDto;
    export type RequestHeaders = {};
    export type ResponseBody = Terrain;
  }

  /**
   * No description
   * @tags terrain
   * @name TerrainControllerFindAll
   * @summary Get all terrains with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/terrain
   * @secure
   */
  export namespace TerrainControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TerrainControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Terrain[];
    };
  }

  /**
   * No description
   * @tags terrain
   * @name TerrainControllerFindOne
   * @summary Get a terrain by id
   * @request GET:/api/v1/terrain/{id}
   * @secure
   */
  export namespace TerrainControllerFindOne {
    export type RequestParams = {
      /** TerrainId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Terrain;
  }

  /**
   * No description
   * @tags terrain
   * @name TerrainControllerUpdate
   * @summary Update a terrain
   * @request PUT:/api/v1/terrain/{id}
   * @secure
   */
  export namespace TerrainControllerUpdate {
    export type RequestParams = {
      /** TerrainId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTerrainDto;
    export type RequestHeaders = {};
    export type ResponseBody = Terrain;
  }

  /**
   * No description
   * @tags terrain
   * @name TerrainControllerRemove
   * @summary Delete a terrain
   * @request DELETE:/api/v1/terrain/{id}
   * @secure
   */
  export namespace TerrainControllerRemove {
    export type RequestParams = {
      /** TerrainId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags units
   * @name UnitsControllerCreate
   * @summary Create a new units
   * @request POST:/api/v1/units
   * @secure
   */
  export namespace UnitsControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateUnitsDto;
    export type RequestHeaders = {};
    export type ResponseBody = Units;
  }

  /**
   * No description
   * @tags units
   * @name UnitsControllerFindAll
   * @summary Get all unitss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/units
   * @secure
   */
  export namespace UnitsControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: UnitsControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Units[];
    };
  }

  /**
   * No description
   * @tags units
   * @name UnitsControllerFindOne
   * @summary Get a units by id
   * @request GET:/api/v1/units/{id}
   * @secure
   */
  export namespace UnitsControllerFindOne {
    export type RequestParams = {
      /** UnitsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Units;
  }

  /**
   * No description
   * @tags units
   * @name UnitsControllerUpdate
   * @summary Update a units
   * @request PUT:/api/v1/units/{id}
   * @secure
   */
  export namespace UnitsControllerUpdate {
    export type RequestParams = {
      /** UnitsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUnitsDto;
    export type RequestHeaders = {};
    export type ResponseBody = Units;
  }

  /**
   * No description
   * @tags units
   * @name UnitsControllerRemove
   * @summary Delete a units
   * @request DELETE:/api/v1/units/{id}
   * @secure
   */
  export namespace UnitsControllerRemove {
    export type RequestParams = {
      /** UnitsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags unitType
   * @name UnitTypeControllerCreate
   * @summary Create a new unitType
   * @request POST:/api/v1/unit-type
   * @secure
   */
  export namespace UnitTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateUnitTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = UnitType;
  }

  /**
   * No description
   * @tags unitType
   * @name UnitTypeControllerFindAll
   * @summary Get all unitTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/unit-type
   * @secure
   */
  export namespace UnitTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: UnitTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: UnitType[];
    };
  }

  /**
   * No description
   * @tags unitType
   * @name UnitTypeControllerFindOne
   * @summary Get a unitType by id
   * @request GET:/api/v1/unit-type/{id}
   * @secure
   */
  export namespace UnitTypeControllerFindOne {
    export type RequestParams = {
      /** UnitTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UnitType;
  }

  /**
   * No description
   * @tags unitType
   * @name UnitTypeControllerUpdate
   * @summary Update a unitType
   * @request PUT:/api/v1/unit-type/{id}
   * @secure
   */
  export namespace UnitTypeControllerUpdate {
    export type RequestParams = {
      /** UnitTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUnitTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = UnitType;
  }

  /**
   * No description
   * @tags unitType
   * @name UnitTypeControllerRemove
   * @summary Delete a unitType
   * @request DELETE:/api/v1/unit-type/{id}
   * @secure
   */
  export namespace UnitTypeControllerRemove {
    export type RequestParams = {
      /** UnitTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags userStatusType
   * @name UserStatusTypeControllerCreate
   * @summary Create a new userStatusType
   * @request POST:/api/v1/user-status-type
   * @secure
   */
  export namespace UserStatusTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateUserStatusTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = UserStatusType;
  }

  /**
   * No description
   * @tags userStatusType
   * @name UserStatusTypeControllerFindAll
   * @summary Get all userStatusTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/user-status-type
   * @secure
   */
  export namespace UserStatusTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: UserStatusTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: UserStatusType[];
    };
  }

  /**
   * No description
   * @tags userStatusType
   * @name UserStatusTypeControllerFindOne
   * @summary Get a userStatusType by id
   * @request GET:/api/v1/user-status-type/{id}
   * @secure
   */
  export namespace UserStatusTypeControllerFindOne {
    export type RequestParams = {
      /** UserStatusTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserStatusType;
  }

  /**
   * No description
   * @tags userStatusType
   * @name UserStatusTypeControllerUpdate
   * @summary Update a userStatusType
   * @request PUT:/api/v1/user-status-type/{id}
   * @secure
   */
  export namespace UserStatusTypeControllerUpdate {
    export type RequestParams = {
      /** UserStatusTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUserStatusTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = UserStatusType;
  }

  /**
   * No description
   * @tags userStatusType
   * @name UserStatusTypeControllerRemove
   * @summary Delete a userStatusType
   * @request DELETE:/api/v1/user-status-type/{id}
   * @secure
   */
  export namespace UserStatusTypeControllerRemove {
    export type RequestParams = {
      /** UserStatusTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags validation
   * @name ValidationControllerCreate
   * @summary Create a new validation
   * @request POST:/api/v1/validation
   * @secure
   */
  export namespace ValidationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateValidationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Validation;
  }

  /**
   * No description
   * @tags validation
   * @name ValidationControllerFindAll
   * @summary Get all validations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/validation
   * @secure
   */
  export namespace ValidationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ValidationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Validation[];
    };
  }

  /**
   * No description
   * @tags validation
   * @name ValidationControllerFindOne
   * @summary Get a validation by id
   * @request GET:/api/v1/validation/{id}
   * @secure
   */
  export namespace ValidationControllerFindOne {
    export type RequestParams = {
      /** ValidationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Validation;
  }

  /**
   * No description
   * @tags validation
   * @name ValidationControllerUpdate
   * @summary Update a validation
   * @request PUT:/api/v1/validation/{id}
   * @secure
   */
  export namespace ValidationControllerUpdate {
    export type RequestParams = {
      /** ValidationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateValidationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Validation;
  }

  /**
   * No description
   * @tags validation
   * @name ValidationControllerRemove
   * @summary Delete a validation
   * @request DELETE:/api/v1/validation/{id}
   * @secure
   */
  export namespace ValidationControllerRemove {
    export type RequestParams = {
      /** ValidationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags vegetation
   * @name VegetationControllerCreate
   * @summary Create a new vegetation
   * @request POST:/api/v1/vegetation
   * @secure
   */
  export namespace VegetationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVegetationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Vegetation;
  }

  /**
   * No description
   * @tags vegetation
   * @name VegetationControllerFindAll
   * @summary Get all vegetations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vegetation
   * @secure
   */
  export namespace VegetationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VegetationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Vegetation[];
    };
  }

  /**
   * No description
   * @tags vegetation
   * @name VegetationControllerFindOne
   * @summary Get a vegetation by id
   * @request GET:/api/v1/vegetation/{id}
   * @secure
   */
  export namespace VegetationControllerFindOne {
    export type RequestParams = {
      /** VegetationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Vegetation;
  }

  /**
   * No description
   * @tags vegetation
   * @name VegetationControllerUpdate
   * @summary Update a vegetation
   * @request PUT:/api/v1/vegetation/{id}
   * @secure
   */
  export namespace VegetationControllerUpdate {
    export type RequestParams = {
      /** VegetationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVegetationDto;
    export type RequestHeaders = {};
    export type ResponseBody = Vegetation;
  }

  /**
   * No description
   * @tags vegetation
   * @name VegetationControllerRemove
   * @summary Delete a vegetation
   * @request DELETE:/api/v1/vegetation/{id}
   * @secure
   */
  export namespace VegetationControllerRemove {
    export type RequestParams = {
      /** VegetationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags veinCode
   * @name VeinCodeControllerCreate
   * @summary Create a new veinCode
   * @request POST:/api/v1/vein-code
   * @secure
   */
  export namespace VeinCodeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVeinCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = VeinCode;
  }

  /**
   * No description
   * @tags veinCode
   * @name VeinCodeControllerFindAll
   * @summary Get all veinCodes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vein-code
   * @secure
   */
  export namespace VeinCodeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VeinCodeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: VeinCode[];
    };
  }

  /**
   * No description
   * @tags veinCode
   * @name VeinCodeControllerFindOne
   * @summary Get a veinCode by id
   * @request GET:/api/v1/vein-code/{id}
   * @secure
   */
  export namespace VeinCodeControllerFindOne {
    export type RequestParams = {
      /** VeinCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VeinCode;
  }

  /**
   * No description
   * @tags veinCode
   * @name VeinCodeControllerUpdate
   * @summary Update a veinCode
   * @request PUT:/api/v1/vein-code/{id}
   * @secure
   */
  export namespace VeinCodeControllerUpdate {
    export type RequestParams = {
      /** VeinCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVeinCodeDto;
    export type RequestHeaders = {};
    export type ResponseBody = VeinCode;
  }

  /**
   * No description
   * @tags veinCode
   * @name VeinCodeControllerRemove
   * @summary Delete a veinCode
   * @request DELETE:/api/v1/vein-code/{id}
   * @secure
   */
  export namespace VeinCodeControllerRemove {
    export type RequestParams = {
      /** VeinCodeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags veinStyle
   * @name VeinStyleControllerCreate
   * @summary Create a new veinStyle
   * @request POST:/api/v1/vein-style
   * @secure
   */
  export namespace VeinStyleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVeinStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = VeinStyle;
  }

  /**
   * No description
   * @tags veinStyle
   * @name VeinStyleControllerFindAll
   * @summary Get all veinStyles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vein-style
   * @secure
   */
  export namespace VeinStyleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VeinStyleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: VeinStyle[];
    };
  }

  /**
   * No description
   * @tags veinStyle
   * @name VeinStyleControllerFindOne
   * @summary Get a veinStyle by id
   * @request GET:/api/v1/vein-style/{id}
   * @secure
   */
  export namespace VeinStyleControllerFindOne {
    export type RequestParams = {
      /** VeinStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VeinStyle;
  }

  /**
   * No description
   * @tags veinStyle
   * @name VeinStyleControllerUpdate
   * @summary Update a veinStyle
   * @request PUT:/api/v1/vein-style/{id}
   * @secure
   */
  export namespace VeinStyleControllerUpdate {
    export type RequestParams = {
      /** VeinStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVeinStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = VeinStyle;
  }

  /**
   * No description
   * @tags veinStyle
   * @name VeinStyleControllerRemove
   * @summary Delete a veinStyle
   * @request DELETE:/api/v1/vein-style/{id}
   * @secure
   */
  export namespace VeinStyleControllerRemove {
    export type RequestParams = {
      /** VeinStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags veinTexture
   * @name VeinTextureControllerCreate
   * @summary Create a new veinTexture
   * @request POST:/api/v1/vein-texture
   * @secure
   */
  export namespace VeinTextureControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVeinTextureDto;
    export type RequestHeaders = {};
    export type ResponseBody = VeinTexture;
  }

  /**
   * No description
   * @tags veinTexture
   * @name VeinTextureControllerFindAll
   * @summary Get all veinTextures with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vein-texture
   * @secure
   */
  export namespace VeinTextureControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VeinTextureControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: VeinTexture[];
    };
  }

  /**
   * No description
   * @tags veinTexture
   * @name VeinTextureControllerFindOne
   * @summary Get a veinTexture by id
   * @request GET:/api/v1/vein-texture/{id}
   * @secure
   */
  export namespace VeinTextureControllerFindOne {
    export type RequestParams = {
      /** VeinTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VeinTexture;
  }

  /**
   * No description
   * @tags veinTexture
   * @name VeinTextureControllerUpdate
   * @summary Update a veinTexture
   * @request PUT:/api/v1/vein-texture/{id}
   * @secure
   */
  export namespace VeinTextureControllerUpdate {
    export type RequestParams = {
      /** VeinTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVeinTextureDto;
    export type RequestHeaders = {};
    export type ResponseBody = VeinTexture;
  }

  /**
   * No description
   * @tags veinTexture
   * @name VeinTextureControllerRemove
   * @summary Delete a veinTexture
   * @request DELETE:/api/v1/vein-texture/{id}
   * @secure
   */
  export namespace VeinTextureControllerRemove {
    export type RequestParams = {
      /** VeinTextureId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags vergence
   * @name VergenceControllerCreate
   * @summary Create a new vergence
   * @request POST:/api/v1/vergence
   * @secure
   */
  export namespace VergenceControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVergenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = Vergence;
  }

  /**
   * No description
   * @tags vergence
   * @name VergenceControllerFindAll
   * @summary Get all vergences with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vergence
   * @secure
   */
  export namespace VergenceControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VergenceControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Vergence[];
    };
  }

  /**
   * No description
   * @tags vergence
   * @name VergenceControllerFindOne
   * @summary Get a vergence by id
   * @request GET:/api/v1/vergence/{id}
   * @secure
   */
  export namespace VergenceControllerFindOne {
    export type RequestParams = {
      /** VergenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Vergence;
  }

  /**
   * No description
   * @tags vergence
   * @name VergenceControllerUpdate
   * @summary Update a vergence
   * @request PUT:/api/v1/vergence/{id}
   * @secure
   */
  export namespace VergenceControllerUpdate {
    export type RequestParams = {
      /** VergenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVergenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = Vergence;
  }

  /**
   * No description
   * @tags vergence
   * @name VergenceControllerRemove
   * @summary Delete a vergence
   * @request DELETE:/api/v1/vergence/{id}
   * @secure
   */
  export namespace VergenceControllerRemove {
    export type RequestParams = {
      /** VergenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags waterIntersectionType
   * @name WaterIntersectionTypeControllerCreate
   * @summary Create a new waterIntersectionType
   * @request POST:/api/v1/water-intersection-type
   * @secure
   */
  export namespace WaterIntersectionTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateWaterIntersectionTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = WaterIntersectionType;
  }

  /**
   * No description
   * @tags waterIntersectionType
   * @name WaterIntersectionTypeControllerFindAll
   * @summary Get all waterIntersectionTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/water-intersection-type
   * @secure
   */
  export namespace WaterIntersectionTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: WaterIntersectionTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: WaterIntersectionType[];
    };
  }

  /**
   * No description
   * @tags waterIntersectionType
   * @name WaterIntersectionTypeControllerFindOne
   * @summary Get a waterIntersectionType by id
   * @request GET:/api/v1/water-intersection-type/{id}
   * @secure
   */
  export namespace WaterIntersectionTypeControllerFindOne {
    export type RequestParams = {
      /** WaterIntersectionTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WaterIntersectionType;
  }

  /**
   * No description
   * @tags waterIntersectionType
   * @name WaterIntersectionTypeControllerUpdate
   * @summary Update a waterIntersectionType
   * @request PUT:/api/v1/water-intersection-type/{id}
   * @secure
   */
  export namespace WaterIntersectionTypeControllerUpdate {
    export type RequestParams = {
      /** WaterIntersectionTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateWaterIntersectionTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = WaterIntersectionType;
  }

  /**
   * No description
   * @tags waterIntersectionType
   * @name WaterIntersectionTypeControllerRemove
   * @summary Delete a waterIntersectionType
   * @request DELETE:/api/v1/water-intersection-type/{id}
   * @secure
   */
  export namespace WaterIntersectionTypeControllerRemove {
    export type RequestParams = {
      /** WaterIntersectionTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags waterQuality
   * @name WaterQualityControllerCreate
   * @summary Create a new waterQuality
   * @request POST:/api/v1/water-quality
   * @secure
   */
  export namespace WaterQualityControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateWaterQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = WaterQuality;
  }

  /**
   * No description
   * @tags waterQuality
   * @name WaterQualityControllerFindAll
   * @summary Get all waterQualitys with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/water-quality
   * @secure
   */
  export namespace WaterQualityControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: WaterQualityControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: WaterQuality[];
    };
  }

  /**
   * No description
   * @tags waterQuality
   * @name WaterQualityControllerFindOne
   * @summary Get a waterQuality by id
   * @request GET:/api/v1/water-quality/{id}
   * @secure
   */
  export namespace WaterQualityControllerFindOne {
    export type RequestParams = {
      /** WaterQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WaterQuality;
  }

  /**
   * No description
   * @tags waterQuality
   * @name WaterQualityControllerUpdate
   * @summary Update a waterQuality
   * @request PUT:/api/v1/water-quality/{id}
   * @secure
   */
  export namespace WaterQualityControllerUpdate {
    export type RequestParams = {
      /** WaterQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateWaterQualityDto;
    export type RequestHeaders = {};
    export type ResponseBody = WaterQuality;
  }

  /**
   * No description
   * @tags waterQuality
   * @name WaterQualityControllerRemove
   * @summary Delete a waterQuality
   * @request DELETE:/api/v1/water-quality/{id}
   * @secure
   */
  export namespace WaterQualityControllerRemove {
    export type RequestParams = {
      /** WaterQualityId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags weathering
   * @name WeatheringControllerCreate
   * @summary Create a new weathering
   * @request POST:/api/v1/weathering
   * @secure
   */
  export namespace WeatheringControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateWeatheringDto;
    export type RequestHeaders = {};
    export type ResponseBody = Weathering;
  }

  /**
   * No description
   * @tags weathering
   * @name WeatheringControllerFindAll
   * @summary Get all weatherings with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/weathering
   * @secure
   */
  export namespace WeatheringControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: WeatheringControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Weathering[];
    };
  }

  /**
   * No description
   * @tags weathering
   * @name WeatheringControllerFindOne
   * @summary Get a weathering by id
   * @request GET:/api/v1/weathering/{id}
   * @secure
   */
  export namespace WeatheringControllerFindOne {
    export type RequestParams = {
      /** WeatheringId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Weathering;
  }

  /**
   * No description
   * @tags weathering
   * @name WeatheringControllerUpdate
   * @summary Update a weathering
   * @request PUT:/api/v1/weathering/{id}
   * @secure
   */
  export namespace WeatheringControllerUpdate {
    export type RequestParams = {
      /** WeatheringId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateWeatheringDto;
    export type RequestHeaders = {};
    export type ResponseBody = Weathering;
  }

  /**
   * No description
   * @tags weathering
   * @name WeatheringControllerRemove
   * @summary Delete a weathering
   * @request DELETE:/api/v1/weathering/{id}
   * @secure
   */
  export namespace WeatheringControllerRemove {
    export type RequestParams = {
      /** WeatheringId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags weathStyle
   * @name WeathStyleControllerCreate
   * @summary Create a new weathStyle
   * @request POST:/api/v1/weath-style
   * @secure
   */
  export namespace WeathStyleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateWeathStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = WeathStyle;
  }

  /**
   * No description
   * @tags weathStyle
   * @name WeathStyleControllerFindAll
   * @summary Get all weathStyles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/weath-style
   * @secure
   */
  export namespace WeathStyleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: WeathStyleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: WeathStyle[];
    };
  }

  /**
   * No description
   * @tags weathStyle
   * @name WeathStyleControllerFindOne
   * @summary Get a weathStyle by id
   * @request GET:/api/v1/weath-style/{id}
   * @secure
   */
  export namespace WeathStyleControllerFindOne {
    export type RequestParams = {
      /** WeathStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WeathStyle;
  }

  /**
   * No description
   * @tags weathStyle
   * @name WeathStyleControllerUpdate
   * @summary Update a weathStyle
   * @request PUT:/api/v1/weath-style/{id}
   * @secure
   */
  export namespace WeathStyleControllerUpdate {
    export type RequestParams = {
      /** WeathStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateWeathStyleDto;
    export type RequestHeaders = {};
    export type ResponseBody = WeathStyle;
  }

  /**
   * No description
   * @tags weathStyle
   * @name WeathStyleControllerRemove
   * @summary Delete a weathStyle
   * @request DELETE:/api/v1/weath-style/{id}
   * @secure
   */
  export namespace WeathStyleControllerRemove {
    export type RequestParams = {
      /** WeathStyleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags xrfBagType
   * @name XrfBagTypeControllerCreate
   * @summary Create a new xrfBagType
   * @request POST:/api/v1/xrf-bag-type
   * @secure
   */
  export namespace XrfBagTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateXrfBagTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfBagType;
  }

  /**
   * No description
   * @tags xrfBagType
   * @name XrfBagTypeControllerFindAll
   * @summary Get all xrfBagTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/xrf-bag-type
   * @secure
   */
  export namespace XrfBagTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: XrfBagTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: XrfBagType[];
    };
  }

  /**
   * No description
   * @tags xrfBagType
   * @name XrfBagTypeControllerFindOne
   * @summary Get a xrfBagType by id
   * @request GET:/api/v1/xrf-bag-type/{id}
   * @secure
   */
  export namespace XrfBagTypeControllerFindOne {
    export type RequestParams = {
      /** XrfBagTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = XrfBagType;
  }

  /**
   * No description
   * @tags xrfBagType
   * @name XrfBagTypeControllerUpdate
   * @summary Update a xrfBagType
   * @request PUT:/api/v1/xrf-bag-type/{id}
   * @secure
   */
  export namespace XrfBagTypeControllerUpdate {
    export type RequestParams = {
      /** XrfBagTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateXrfBagTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfBagType;
  }

  /**
   * No description
   * @tags xrfBagType
   * @name XrfBagTypeControllerRemove
   * @summary Delete a xrfBagType
   * @request DELETE:/api/v1/xrf-bag-type/{id}
   * @secure
   */
  export namespace XrfBagTypeControllerRemove {
    export type RequestParams = {
      /** XrfBagTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags youngingIndicator
   * @name YoungingIndicatorControllerCreate
   * @summary Create a new youngingIndicator
   * @request POST:/api/v1/younging-indicator
   * @secure
   */
  export namespace YoungingIndicatorControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateYoungingIndicatorDto;
    export type RequestHeaders = {};
    export type ResponseBody = YoungingIndicator;
  }

  /**
   * No description
   * @tags youngingIndicator
   * @name YoungingIndicatorControllerFindAll
   * @summary Get all youngingIndicators with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/younging-indicator
   * @secure
   */
  export namespace YoungingIndicatorControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: YoungingIndicatorControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: YoungingIndicator[];
    };
  }

  /**
   * No description
   * @tags youngingIndicator
   * @name YoungingIndicatorControllerFindOne
   * @summary Get a youngingIndicator by id
   * @request GET:/api/v1/younging-indicator/{id}
   * @secure
   */
  export namespace YoungingIndicatorControllerFindOne {
    export type RequestParams = {
      /** YoungingIndicatorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = YoungingIndicator;
  }

  /**
   * No description
   * @tags youngingIndicator
   * @name YoungingIndicatorControllerUpdate
   * @summary Update a youngingIndicator
   * @request PUT:/api/v1/younging-indicator/{id}
   * @secure
   */
  export namespace YoungingIndicatorControllerUpdate {
    export type RequestParams = {
      /** YoungingIndicatorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateYoungingIndicatorDto;
    export type RequestHeaders = {};
    export type ResponseBody = YoungingIndicator;
  }

  /**
   * No description
   * @tags youngingIndicator
   * @name YoungingIndicatorControllerRemove
   * @summary Delete a youngingIndicator
   * @request DELETE:/api/v1/younging-indicator/{id}
   * @secure
   */
  export namespace YoungingIndicatorControllerRemove {
    export type RequestParams = {
      /** YoungingIndicatorId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayBatch
   * @name AssayBatchControllerCreate
   * @summary Create a new assayBatch
   * @request POST:/api/v1/assay-batch
   * @secure
   */
  export namespace AssayBatchControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayBatchDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatch;
  }

  /**
   * No description
   * @tags assayBatch
   * @name AssayBatchControllerFindAll
   * @summary Get all assayBatchs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-batch
   * @secure
   */
  export namespace AssayBatchControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayBatchControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayBatch[];
    };
  }

  /**
   * No description
   * @tags assayBatch
   * @name AssayBatchControllerFindOne
   * @summary Get a assayBatch by id
   * @request GET:/api/v1/assay-batch/{id}
   * @secure
   */
  export namespace AssayBatchControllerFindOne {
    export type RequestParams = {
      /** AssayBatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatch;
  }

  /**
   * No description
   * @tags assayBatch
   * @name AssayBatchControllerUpdate
   * @summary Update a assayBatch
   * @request PUT:/api/v1/assay-batch/{id}
   * @secure
   */
  export namespace AssayBatchControllerUpdate {
    export type RequestParams = {
      /** AssayBatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayBatchDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatch;
  }

  /**
   * No description
   * @tags assayBatch
   * @name AssayBatchControllerRemove
   * @summary Delete a assayBatch
   * @request DELETE:/api/v1/assay-batch/{id}
   * @secure
   */
  export namespace AssayBatchControllerRemove {
    export type RequestParams = {
      /** AssayBatchId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayBatchDetail
   * @name AssayBatchDetailControllerCreate
   * @summary Create a new assayBatchDetail
   * @request POST:/api/v1/assay-batch-detail
   * @secure
   */
  export namespace AssayBatchDetailControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayBatchDetailDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchDetail;
  }

  /**
   * No description
   * @tags assayBatchDetail
   * @name AssayBatchDetailControllerFindAll
   * @summary Get all assayBatchDetails with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-batch-detail
   * @secure
   */
  export namespace AssayBatchDetailControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayBatchDetailControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayBatchDetail[];
    };
  }

  /**
   * No description
   * @tags assayBatchDetail
   * @name AssayBatchDetailControllerFindOne
   * @summary Get a assayBatchDetail by id
   * @request GET:/api/v1/assay-batch-detail/{id}
   * @secure
   */
  export namespace AssayBatchDetailControllerFindOne {
    export type RequestParams = {
      /** AssayBatchDetailId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchDetail;
  }

  /**
   * No description
   * @tags assayBatchDetail
   * @name AssayBatchDetailControllerUpdate
   * @summary Update a assayBatchDetail
   * @request PUT:/api/v1/assay-batch-detail/{id}
   * @secure
   */
  export namespace AssayBatchDetailControllerUpdate {
    export type RequestParams = {
      /** AssayBatchDetailId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayBatchDetailDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchDetail;
  }

  /**
   * No description
   * @tags assayBatchDetail
   * @name AssayBatchDetailControllerRemove
   * @summary Delete a assayBatchDetail
   * @request DELETE:/api/v1/assay-batch-detail/{id}
   * @secure
   */
  export namespace AssayBatchDetailControllerRemove {
    export type RequestParams = {
      /** AssayBatchDetailId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayBatchStatus
   * @name AssayBatchStatusControllerCreate
   * @summary Create a new assayBatchStatus
   * @request POST:/api/v1/assay-batch-status
   * @secure
   */
  export namespace AssayBatchStatusControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayBatchStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchStatus;
  }

  /**
   * No description
   * @tags assayBatchStatus
   * @name AssayBatchStatusControllerFindAll
   * @summary Get all assayBatchStatuss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-batch-status
   * @secure
   */
  export namespace AssayBatchStatusControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayBatchStatusControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayBatchStatus[];
    };
  }

  /**
   * No description
   * @tags assayBatchStatus
   * @name AssayBatchStatusControllerFindOne
   * @summary Get a assayBatchStatus by id
   * @request GET:/api/v1/assay-batch-status/{id}
   * @secure
   */
  export namespace AssayBatchStatusControllerFindOne {
    export type RequestParams = {
      /** AssayBatchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchStatus;
  }

  /**
   * No description
   * @tags assayBatchStatus
   * @name AssayBatchStatusControllerUpdate
   * @summary Update a assayBatchStatus
   * @request PUT:/api/v1/assay-batch-status/{id}
   * @secure
   */
  export namespace AssayBatchStatusControllerUpdate {
    export type RequestParams = {
      /** AssayBatchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayBatchStatusDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchStatus;
  }

  /**
   * No description
   * @tags assayBatchStatus
   * @name AssayBatchStatusControllerRemove
   * @summary Delete a assayBatchStatus
   * @request DELETE:/api/v1/assay-batch-status/{id}
   * @secure
   */
  export namespace AssayBatchStatusControllerRemove {
    export type RequestParams = {
      /** AssayBatchStatusId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayBatchStatusLog
   * @name AssayBatchStatusLogControllerCreate
   * @summary Create a new assayBatchStatusLog
   * @request POST:/api/v1/assay-batch-status-log
   * @secure
   */
  export namespace AssayBatchStatusLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayBatchStatusLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchStatusLog;
  }

  /**
   * No description
   * @tags assayBatchStatusLog
   * @name AssayBatchStatusLogControllerFindAll
   * @summary Get all assayBatchStatusLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-batch-status-log
   * @secure
   */
  export namespace AssayBatchStatusLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayBatchStatusLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayBatchStatusLog[];
    };
  }

  /**
   * No description
   * @tags assayBatchStatusLog
   * @name AssayBatchStatusLogControllerFindOne
   * @summary Get a assayBatchStatusLog by id
   * @request GET:/api/v1/assay-batch-status-log/{id}
   * @secure
   */
  export namespace AssayBatchStatusLogControllerFindOne {
    export type RequestParams = {
      /** AssayBatchStatusLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchStatusLog;
  }

  /**
   * No description
   * @tags assayBatchStatusLog
   * @name AssayBatchStatusLogControllerUpdate
   * @summary Update a assayBatchStatusLog
   * @request PUT:/api/v1/assay-batch-status-log/{id}
   * @secure
   */
  export namespace AssayBatchStatusLogControllerUpdate {
    export type RequestParams = {
      /** AssayBatchStatusLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayBatchStatusLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayBatchStatusLog;
  }

  /**
   * No description
   * @tags assayBatchStatusLog
   * @name AssayBatchStatusLogControllerRemove
   * @summary Delete a assayBatchStatusLog
   * @request DELETE:/api/v1/assay-batch-status-log/{id}
   * @secure
   */
  export namespace AssayBatchStatusLogControllerRemove {
    export type RequestParams = {
      /** AssayBatchStatusLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayElement
   * @name AssayElementControllerCreate
   * @summary Create a new assayElement
   * @request POST:/api/v1/assay-element
   * @secure
   */
  export namespace AssayElementControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayElementDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayElement;
  }

  /**
   * No description
   * @tags assayElement
   * @name AssayElementControllerFindAll
   * @summary Get all assayElements with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-element
   * @secure
   */
  export namespace AssayElementControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayElementControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayElement[];
    };
  }

  /**
   * No description
   * @tags assayElement
   * @name AssayElementControllerFindOne
   * @summary Get a assayElement by id
   * @request GET:/api/v1/assay-element/{id}
   * @secure
   */
  export namespace AssayElementControllerFindOne {
    export type RequestParams = {
      /** AssayElementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayElement;
  }

  /**
   * No description
   * @tags assayElement
   * @name AssayElementControllerUpdate
   * @summary Update a assayElement
   * @request PUT:/api/v1/assay-element/{id}
   * @secure
   */
  export namespace AssayElementControllerUpdate {
    export type RequestParams = {
      /** AssayElementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayElementDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayElement;
  }

  /**
   * No description
   * @tags assayElement
   * @name AssayElementControllerRemove
   * @summary Delete a assayElement
   * @request DELETE:/api/v1/assay-element/{id}
   * @secure
   */
  export namespace AssayElementControllerRemove {
    export type RequestParams = {
      /** AssayElementId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayElementGroup
   * @name AssayElementGroupControllerCreate
   * @summary Create a new assayElementGroup
   * @request POST:/api/v1/assay-element-group
   * @secure
   */
  export namespace AssayElementGroupControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayElementGroupDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayElementGroup;
  }

  /**
   * No description
   * @tags assayElementGroup
   * @name AssayElementGroupControllerFindAll
   * @summary Get all assayElementGroups with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-element-group
   * @secure
   */
  export namespace AssayElementGroupControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayElementGroupControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayElementGroup[];
    };
  }

  /**
   * No description
   * @tags assayElementGroup
   * @name AssayElementGroupControllerFindOne
   * @summary Get a assayElementGroup by id
   * @request GET:/api/v1/assay-element-group/{id}
   * @secure
   */
  export namespace AssayElementGroupControllerFindOne {
    export type RequestParams = {
      /** AssayElementGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayElementGroup;
  }

  /**
   * No description
   * @tags assayElementGroup
   * @name AssayElementGroupControllerUpdate
   * @summary Update a assayElementGroup
   * @request PUT:/api/v1/assay-element-group/{id}
   * @secure
   */
  export namespace AssayElementGroupControllerUpdate {
    export type RequestParams = {
      /** AssayElementGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayElementGroupDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayElementGroup;
  }

  /**
   * No description
   * @tags assayElementGroup
   * @name AssayElementGroupControllerRemove
   * @summary Delete a assayElementGroup
   * @request DELETE:/api/v1/assay-element-group/{id}
   * @secure
   */
  export namespace AssayElementGroupControllerRemove {
    export type RequestParams = {
      /** AssayElementGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayLab
   * @name AssayLabControllerCreate
   * @summary Create a new assayLab
   * @request POST:/api/v1/assay-lab
   * @secure
   */
  export namespace AssayLabControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayLabDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLab;
  }

  /**
   * No description
   * @tags assayLab
   * @name AssayLabControllerFindAll
   * @summary Get all assayLabs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-lab
   * @secure
   */
  export namespace AssayLabControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayLabControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayLab[];
    };
  }

  /**
   * No description
   * @tags assayLab
   * @name AssayLabControllerFindOne
   * @summary Get a assayLab by id
   * @request GET:/api/v1/assay-lab/{id}
   * @secure
   */
  export namespace AssayLabControllerFindOne {
    export type RequestParams = {
      /** AssayLabId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLab;
  }

  /**
   * No description
   * @tags assayLab
   * @name AssayLabControllerUpdate
   * @summary Update a assayLab
   * @request PUT:/api/v1/assay-lab/{id}
   * @secure
   */
  export namespace AssayLabControllerUpdate {
    export type RequestParams = {
      /** AssayLabId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayLabDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLab;
  }

  /**
   * No description
   * @tags assayLab
   * @name AssayLabControllerRemove
   * @summary Delete a assayLab
   * @request DELETE:/api/v1/assay-lab/{id}
   * @secure
   */
  export namespace AssayLabControllerRemove {
    export type RequestParams = {
      /** AssayLabId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayLabElementAlias
   * @name AssayLabElementAliasControllerCreate
   * @summary Create a new assayLabElementAlias
   * @request POST:/api/v1/assay-lab-element-alias
   * @secure
   */
  export namespace AssayLabElementAliasControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayLabElementAliasDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLabElementAlias;
  }

  /**
   * No description
   * @tags assayLabElementAlias
   * @name AssayLabElementAliasControllerFindAll
   * @summary Get all assayLabElementAliass with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-lab-element-alias
   * @secure
   */
  export namespace AssayLabElementAliasControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayLabElementAliasControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayLabElementAlias[];
    };
  }

  /**
   * No description
   * @tags assayLabElementAlias
   * @name AssayLabElementAliasControllerFindOne
   * @summary Get a assayLabElementAlias by id
   * @request GET:/api/v1/assay-lab-element-alias/{id}
   * @secure
   */
  export namespace AssayLabElementAliasControllerFindOne {
    export type RequestParams = {
      /** AssayLabElementAliasId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLabElementAlias;
  }

  /**
   * No description
   * @tags assayLabElementAlias
   * @name AssayLabElementAliasControllerUpdate
   * @summary Update a assayLabElementAlias
   * @request PUT:/api/v1/assay-lab-element-alias/{id}
   * @secure
   */
  export namespace AssayLabElementAliasControllerUpdate {
    export type RequestParams = {
      /** AssayLabElementAliasId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayLabElementAliasDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLabElementAlias;
  }

  /**
   * No description
   * @tags assayLabElementAlias
   * @name AssayLabElementAliasControllerRemove
   * @summary Delete a assayLabElementAlias
   * @request DELETE:/api/v1/assay-lab-element-alias/{id}
   * @secure
   */
  export namespace AssayLabElementAliasControllerRemove {
    export type RequestParams = {
      /** AssayLabElementAliasId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayLabMethod
   * @name AssayLabMethodControllerCreate
   * @summary Create a new assayLabMethod
   * @request POST:/api/v1/assay-lab-method
   * @secure
   */
  export namespace AssayLabMethodControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayLabMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLabMethod;
  }

  /**
   * No description
   * @tags assayLabMethod
   * @name AssayLabMethodControllerFindAll
   * @summary Get all assayLabMethods with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-lab-method
   * @secure
   */
  export namespace AssayLabMethodControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayLabMethodControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayLabMethod[];
    };
  }

  /**
   * No description
   * @tags assayLabMethod
   * @name AssayLabMethodControllerFindOne
   * @summary Get a assayLabMethod by id
   * @request GET:/api/v1/assay-lab-method/{id}
   * @secure
   */
  export namespace AssayLabMethodControllerFindOne {
    export type RequestParams = {
      /** AssayLabMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLabMethod;
  }

  /**
   * No description
   * @tags assayLabMethod
   * @name AssayLabMethodControllerUpdate
   * @summary Update a assayLabMethod
   * @request PUT:/api/v1/assay-lab-method/{id}
   * @secure
   */
  export namespace AssayLabMethodControllerUpdate {
    export type RequestParams = {
      /** AssayLabMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayLabMethodDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayLabMethod;
  }

  /**
   * No description
   * @tags assayLabMethod
   * @name AssayLabMethodControllerRemove
   * @summary Delete a assayLabMethod
   * @request DELETE:/api/v1/assay-lab-method/{id}
   * @secure
   */
  export namespace AssayLabMethodControllerRemove {
    export type RequestParams = {
      /** AssayLabMethodId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assayMethodGeneric
   * @name AssayMethodGenericControllerCreate
   * @summary Create a new assayMethodGeneric
   * @request POST:/api/v1/assay-method-generic
   * @secure
   */
  export namespace AssayMethodGenericControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayMethodGenericDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayMethodGeneric;
  }

  /**
   * No description
   * @tags assayMethodGeneric
   * @name AssayMethodGenericControllerFindAll
   * @summary Get all assayMethodGenerics with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay-method-generic
   * @secure
   */
  export namespace AssayMethodGenericControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayMethodGenericControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: AssayMethodGeneric[];
    };
  }

  /**
   * No description
   * @tags assayMethodGeneric
   * @name AssayMethodGenericControllerFindOne
   * @summary Get a assayMethodGeneric by id
   * @request GET:/api/v1/assay-method-generic/{id}
   * @secure
   */
  export namespace AssayMethodGenericControllerFindOne {
    export type RequestParams = {
      /** AssayMethodGenericId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AssayMethodGeneric;
  }

  /**
   * No description
   * @tags assayMethodGeneric
   * @name AssayMethodGenericControllerUpdate
   * @summary Update a assayMethodGeneric
   * @request PUT:/api/v1/assay-method-generic/{id}
   * @secure
   */
  export namespace AssayMethodGenericControllerUpdate {
    export type RequestParams = {
      /** AssayMethodGenericId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayMethodGenericDto;
    export type RequestHeaders = {};
    export type ResponseBody = AssayMethodGeneric;
  }

  /**
   * No description
   * @tags assayMethodGeneric
   * @name AssayMethodGenericControllerRemove
   * @summary Delete a assayMethodGeneric
   * @request DELETE:/api/v1/assay-method-generic/{id}
   * @secure
   */
  export namespace AssayMethodGenericControllerRemove {
    export type RequestParams = {
      /** AssayMethodGenericId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcAnalysisType
   * @name QcAnalysisTypeControllerCreate
   * @summary Create a new qcAnalysisType
   * @request POST:/api/v1/qc-analysis-type
   * @secure
   */
  export namespace QcAnalysisTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcAnalysisTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcAnalysisType;
  }

  /**
   * No description
   * @tags qcAnalysisType
   * @name QcAnalysisTypeControllerFindAll
   * @summary Get all qcAnalysisTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-analysis-type
   * @secure
   */
  export namespace QcAnalysisTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcAnalysisTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcAnalysisType[];
    };
  }

  /**
   * No description
   * @tags qcAnalysisType
   * @name QcAnalysisTypeControllerFindOne
   * @summary Get a qcAnalysisType by id
   * @request GET:/api/v1/qc-analysis-type/{id}
   * @secure
   */
  export namespace QcAnalysisTypeControllerFindOne {
    export type RequestParams = {
      /** QcAnalysisTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcAnalysisType;
  }

  /**
   * No description
   * @tags qcAnalysisType
   * @name QcAnalysisTypeControllerUpdate
   * @summary Update a qcAnalysisType
   * @request PUT:/api/v1/qc-analysis-type/{id}
   * @secure
   */
  export namespace QcAnalysisTypeControllerUpdate {
    export type RequestParams = {
      /** QcAnalysisTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcAnalysisTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcAnalysisType;
  }

  /**
   * No description
   * @tags qcAnalysisType
   * @name QcAnalysisTypeControllerRemove
   * @summary Delete a qcAnalysisType
   * @request DELETE:/api/v1/qc-analysis-type/{id}
   * @secure
   */
  export namespace QcAnalysisTypeControllerRemove {
    export type RequestParams = {
      /** QcAnalysisTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcClassification
   * @name QcClassificationControllerCreate
   * @summary Create a new qcClassification
   * @request POST:/api/v1/qc-classification
   * @secure
   */
  export namespace QcClassificationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcClassification;
  }

  /**
   * No description
   * @tags qcClassification
   * @name QcClassificationControllerFindAll
   * @summary Get all qcClassifications with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-classification
   * @secure
   */
  export namespace QcClassificationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcClassificationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcClassification[];
    };
  }

  /**
   * No description
   * @tags qcClassification
   * @name QcClassificationControllerFindOne
   * @summary Get a qcClassification by id
   * @request GET:/api/v1/qc-classification/{id}
   * @secure
   */
  export namespace QcClassificationControllerFindOne {
    export type RequestParams = {
      /** QcClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcClassification;
  }

  /**
   * No description
   * @tags qcClassification
   * @name QcClassificationControllerUpdate
   * @summary Update a qcClassification
   * @request PUT:/api/v1/qc-classification/{id}
   * @secure
   */
  export namespace QcClassificationControllerUpdate {
    export type RequestParams = {
      /** QcClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcClassificationDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcClassification;
  }

  /**
   * No description
   * @tags qcClassification
   * @name QcClassificationControllerRemove
   * @summary Delete a qcClassification
   * @request DELETE:/api/v1/qc-classification/{id}
   * @secure
   */
  export namespace QcClassificationControllerRemove {
    export type RequestParams = {
      /** QcClassificationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcFilteredset
   * @name QcFilteredsetControllerCreate
   * @summary Create a new qcFilteredset
   * @request POST:/api/v1/qc-filteredset
   * @secure
   */
  export namespace QcFilteredsetControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcFilteredsetDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcFilteredset;
  }

  /**
   * No description
   * @tags qcFilteredset
   * @name QcFilteredsetControllerFindAll
   * @summary Get all qcFilteredsets with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-filteredset
   * @secure
   */
  export namespace QcFilteredsetControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcFilteredsetControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcFilteredset[];
    };
  }

  /**
   * No description
   * @tags qcFilteredset
   * @name QcFilteredsetControllerFindOne
   * @summary Get a qcFilteredset by id
   * @request GET:/api/v1/qc-filteredset/{id}
   * @secure
   */
  export namespace QcFilteredsetControllerFindOne {
    export type RequestParams = {
      /** QcFilteredsetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcFilteredset;
  }

  /**
   * No description
   * @tags qcFilteredset
   * @name QcFilteredsetControllerUpdate
   * @summary Update a qcFilteredset
   * @request PUT:/api/v1/qc-filteredset/{id}
   * @secure
   */
  export namespace QcFilteredsetControllerUpdate {
    export type RequestParams = {
      /** QcFilteredsetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcFilteredsetDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcFilteredset;
  }

  /**
   * No description
   * @tags qcFilteredset
   * @name QcFilteredsetControllerRemove
   * @summary Delete a qcFilteredset
   * @request DELETE:/api/v1/qc-filteredset/{id}
   * @secure
   */
  export namespace QcFilteredsetControllerRemove {
    export type RequestParams = {
      /** QcFilteredsetId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcGroup
   * @name QcGroupControllerCreate
   * @summary Create a new qcGroup
   * @request POST:/api/v1/qc-group
   * @secure
   */
  export namespace QcGroupControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcGroupDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcGroup;
  }

  /**
   * No description
   * @tags qcGroup
   * @name QcGroupControllerFindAll
   * @summary Get all qcGroups with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-group
   * @secure
   */
  export namespace QcGroupControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcGroupControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcGroup[];
    };
  }

  /**
   * No description
   * @tags qcGroup
   * @name QcGroupControllerFindOne
   * @summary Get a qcGroup by id
   * @request GET:/api/v1/qc-group/{id}
   * @secure
   */
  export namespace QcGroupControllerFindOne {
    export type RequestParams = {
      /** QcGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcGroup;
  }

  /**
   * No description
   * @tags qcGroup
   * @name QcGroupControllerUpdate
   * @summary Update a qcGroup
   * @request PUT:/api/v1/qc-group/{id}
   * @secure
   */
  export namespace QcGroupControllerUpdate {
    export type RequestParams = {
      /** QcGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcGroupDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcGroup;
  }

  /**
   * No description
   * @tags qcGroup
   * @name QcGroupControllerRemove
   * @summary Delete a qcGroup
   * @request DELETE:/api/v1/qc-group/{id}
   * @secure
   */
  export namespace QcGroupControllerRemove {
    export type RequestParams = {
      /** QcGroupId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcInsertionRule
   * @name QcInsertionRuleControllerCreate
   * @summary Create a new qcInsertionRule
   * @request POST:/api/v1/qc-insertion-rule
   * @secure
   */
  export namespace QcInsertionRuleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcInsertionRuleDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRule;
  }

  /**
   * No description
   * @tags qcInsertionRule
   * @name QcInsertionRuleControllerFindAll
   * @summary Get all qcInsertionRules with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-insertion-rule
   * @secure
   */
  export namespace QcInsertionRuleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcInsertionRuleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcInsertionRule[];
    };
  }

  /**
   * No description
   * @tags qcInsertionRule
   * @name QcInsertionRuleControllerFindOne
   * @summary Get a qcInsertionRule by id
   * @request GET:/api/v1/qc-insertion-rule/{id}
   * @secure
   */
  export namespace QcInsertionRuleControllerFindOne {
    export type RequestParams = {
      /** QcInsertionRuleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRule;
  }

  /**
   * No description
   * @tags qcInsertionRule
   * @name QcInsertionRuleControllerUpdate
   * @summary Update a qcInsertionRule
   * @request PUT:/api/v1/qc-insertion-rule/{id}
   * @secure
   */
  export namespace QcInsertionRuleControllerUpdate {
    export type RequestParams = {
      /** QcInsertionRuleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcInsertionRuleDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRule;
  }

  /**
   * No description
   * @tags qcInsertionRule
   * @name QcInsertionRuleControllerRemove
   * @summary Delete a qcInsertionRule
   * @request DELETE:/api/v1/qc-insertion-rule/{id}
   * @secure
   */
  export namespace QcInsertionRuleControllerRemove {
    export type RequestParams = {
      /** QcInsertionRuleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcInsertionRuleStandardSequence
   * @name QcInsertionRuleStandardSequenceControllerCreate
   * @summary Create a new qcInsertionRuleStandardSequence
   * @request POST:/api/v1/qc-insertion-rule-standard-sequence
   * @secure
   */
  export namespace QcInsertionRuleStandardSequenceControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcInsertionRuleStandardSequenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRuleStandardSequence;
  }

  /**
   * No description
   * @tags qcInsertionRuleStandardSequence
   * @name QcInsertionRuleStandardSequenceControllerFindAll
   * @summary Get all qcInsertionRuleStandardSequences with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-insertion-rule-standard-sequence
   * @secure
   */
  export namespace QcInsertionRuleStandardSequenceControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcInsertionRuleStandardSequenceControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcInsertionRuleStandardSequence[];
    };
  }

  /**
   * No description
   * @tags qcInsertionRuleStandardSequence
   * @name QcInsertionRuleStandardSequenceControllerFindOne
   * @summary Get a qcInsertionRuleStandardSequence by id
   * @request GET:/api/v1/qc-insertion-rule-standard-sequence/{id}
   * @secure
   */
  export namespace QcInsertionRuleStandardSequenceControllerFindOne {
    export type RequestParams = {
      /** QcInsertionRuleStandardSequenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRuleStandardSequence;
  }

  /**
   * No description
   * @tags qcInsertionRuleStandardSequence
   * @name QcInsertionRuleStandardSequenceControllerUpdate
   * @summary Update a qcInsertionRuleStandardSequence
   * @request PUT:/api/v1/qc-insertion-rule-standard-sequence/{id}
   * @secure
   */
  export namespace QcInsertionRuleStandardSequenceControllerUpdate {
    export type RequestParams = {
      /** QcInsertionRuleStandardSequenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcInsertionRuleStandardSequenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRuleStandardSequence;
  }

  /**
   * No description
   * @tags qcInsertionRuleStandardSequence
   * @name QcInsertionRuleStandardSequenceControllerRemove
   * @summary Delete a qcInsertionRuleStandardSequence
   * @request DELETE:/api/v1/qc-insertion-rule-standard-sequence/{id}
   * @secure
   */
  export namespace QcInsertionRuleStandardSequenceControllerRemove {
    export type RequestParams = {
      /** QcInsertionRuleStandardSequenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcReference
   * @name QcReferenceControllerCreate
   * @summary Create a new qcReference
   * @request POST:/api/v1/qc-reference
   * @secure
   */
  export namespace QcReferenceControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcReferenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReference;
  }

  /**
   * No description
   * @tags qcReference
   * @name QcReferenceControllerFindAll
   * @summary Get all qcReferences with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-reference
   * @secure
   */
  export namespace QcReferenceControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcReferenceControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcReference[];
    };
  }

  /**
   * No description
   * @tags qcReference
   * @name QcReferenceControllerFindOne
   * @summary Get a qcReference by id
   * @request GET:/api/v1/qc-reference/{id}
   * @secure
   */
  export namespace QcReferenceControllerFindOne {
    export type RequestParams = {
      /** QcReferenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcReference;
  }

  /**
   * No description
   * @tags qcReference
   * @name QcReferenceControllerUpdate
   * @summary Update a qcReference
   * @request PUT:/api/v1/qc-reference/{id}
   * @secure
   */
  export namespace QcReferenceControllerUpdate {
    export type RequestParams = {
      /** QcReferenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcReferenceDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReference;
  }

  /**
   * No description
   * @tags qcReference
   * @name QcReferenceControllerRemove
   * @summary Delete a qcReference
   * @request DELETE:/api/v1/qc-reference/{id}
   * @secure
   */
  export namespace QcReferenceControllerRemove {
    export type RequestParams = {
      /** QcReferenceId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcReferenceType
   * @name QcReferenceTypeControllerCreate
   * @summary Create a new qcReferenceType
   * @request POST:/api/v1/qc-reference-type
   * @secure
   */
  export namespace QcReferenceTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcReferenceTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceType;
  }

  /**
   * No description
   * @tags qcReferenceType
   * @name QcReferenceTypeControllerFindAll
   * @summary Get all qcReferenceTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-reference-type
   * @secure
   */
  export namespace QcReferenceTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcReferenceTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcReferenceType[];
    };
  }

  /**
   * No description
   * @tags qcReferenceType
   * @name QcReferenceTypeControllerFindOne
   * @summary Get a qcReferenceType by id
   * @request GET:/api/v1/qc-reference-type/{id}
   * @secure
   */
  export namespace QcReferenceTypeControllerFindOne {
    export type RequestParams = {
      /** QcReferenceTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceType;
  }

  /**
   * No description
   * @tags qcReferenceType
   * @name QcReferenceTypeControllerUpdate
   * @summary Update a qcReferenceType
   * @request PUT:/api/v1/qc-reference-type/{id}
   * @secure
   */
  export namespace QcReferenceTypeControllerUpdate {
    export type RequestParams = {
      /** QcReferenceTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcReferenceTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceType;
  }

  /**
   * No description
   * @tags qcReferenceType
   * @name QcReferenceTypeControllerRemove
   * @summary Delete a qcReferenceType
   * @request DELETE:/api/v1/qc-reference-type/{id}
   * @secure
   */
  export namespace QcReferenceTypeControllerRemove {
    export type RequestParams = {
      /** QcReferenceTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcReferenceValue
   * @name QcReferenceValueControllerCreate
   * @summary Create a new qcReferenceValue
   * @request POST:/api/v1/qc-reference-value
   * @secure
   */
  export namespace QcReferenceValueControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcReferenceValueDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceValue;
  }

  /**
   * No description
   * @tags qcReferenceValue
   * @name QcReferenceValueControllerFindAll
   * @summary Get all qcReferenceValues with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-reference-value
   * @secure
   */
  export namespace QcReferenceValueControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcReferenceValueControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcReferenceValue[];
    };
  }

  /**
   * No description
   * @tags qcReferenceValue
   * @name QcReferenceValueControllerFindOne
   * @summary Get a qcReferenceValue by id
   * @request GET:/api/v1/qc-reference-value/{id}
   * @secure
   */
  export namespace QcReferenceValueControllerFindOne {
    export type RequestParams = {
      /** QcReferenceValueId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceValue;
  }

  /**
   * No description
   * @tags qcReferenceValue
   * @name QcReferenceValueControllerUpdate
   * @summary Update a qcReferenceValue
   * @request PUT:/api/v1/qc-reference-value/{id}
   * @secure
   */
  export namespace QcReferenceValueControllerUpdate {
    export type RequestParams = {
      /** QcReferenceValueId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcReferenceValueDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceValue;
  }

  /**
   * No description
   * @tags qcReferenceValue
   * @name QcReferenceValueControllerRemove
   * @summary Delete a qcReferenceValue
   * @request DELETE:/api/v1/qc-reference-value/{id}
   * @secure
   */
  export namespace QcReferenceValueControllerRemove {
    export type RequestParams = {
      /** QcReferenceValueId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcReferenceValueType
   * @name QcReferenceValueTypeControllerCreate
   * @summary Create a new qcReferenceValueType
   * @request POST:/api/v1/qc-reference-value-type
   * @secure
   */
  export namespace QcReferenceValueTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcReferenceValueTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceValueType;
  }

  /**
   * No description
   * @tags qcReferenceValueType
   * @name QcReferenceValueTypeControllerFindAll
   * @summary Get all qcReferenceValueTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-reference-value-type
   * @secure
   */
  export namespace QcReferenceValueTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcReferenceValueTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcReferenceValueType[];
    };
  }

  /**
   * No description
   * @tags qcReferenceValueType
   * @name QcReferenceValueTypeControllerFindOne
   * @summary Get a qcReferenceValueType by id
   * @request GET:/api/v1/qc-reference-value-type/{id}
   * @secure
   */
  export namespace QcReferenceValueTypeControllerFindOne {
    export type RequestParams = {
      /** QcReferenceValueTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceValueType;
  }

  /**
   * No description
   * @tags qcReferenceValueType
   * @name QcReferenceValueTypeControllerUpdate
   * @summary Update a qcReferenceValueType
   * @request PUT:/api/v1/qc-reference-value-type/{id}
   * @secure
   */
  export namespace QcReferenceValueTypeControllerUpdate {
    export type RequestParams = {
      /** QcReferenceValueTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcReferenceValueTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcReferenceValueType;
  }

  /**
   * No description
   * @tags qcReferenceValueType
   * @name QcReferenceValueTypeControllerRemove
   * @summary Delete a qcReferenceValueType
   * @request DELETE:/api/v1/qc-reference-value-type/{id}
   * @secure
   */
  export namespace QcReferenceValueTypeControllerRemove {
    export type RequestParams = {
      /** QcReferenceValueTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcRule
   * @name QcRuleControllerCreate
   * @summary Create a new qcRule
   * @request POST:/api/v1/qc-rule
   * @secure
   */
  export namespace QcRuleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcRuleDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcRule;
  }

  /**
   * No description
   * @tags qcRule
   * @name QcRuleControllerFindAll
   * @summary Get all qcRules with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-rule
   * @secure
   */
  export namespace QcRuleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcRuleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcRule[];
    };
  }

  /**
   * No description
   * @tags qcRule
   * @name QcRuleControllerFindOne
   * @summary Get a qcRule by id
   * @request GET:/api/v1/qc-rule/{id}
   * @secure
   */
  export namespace QcRuleControllerFindOne {
    export type RequestParams = {
      /** QcRuleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcRule;
  }

  /**
   * No description
   * @tags qcRule
   * @name QcRuleControllerUpdate
   * @summary Update a qcRule
   * @request PUT:/api/v1/qc-rule/{id}
   * @secure
   */
  export namespace QcRuleControllerUpdate {
    export type RequestParams = {
      /** QcRuleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcRuleDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcRule;
  }

  /**
   * No description
   * @tags qcRule
   * @name QcRuleControllerRemove
   * @summary Delete a qcRule
   * @request DELETE:/api/v1/qc-rule/{id}
   * @secure
   */
  export namespace QcRuleControllerRemove {
    export type RequestParams = {
      /** QcRuleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcStatisticalLimits
   * @name QcStatisticalLimitsControllerCreate
   * @summary Create a new qcStatisticalLimits
   * @request POST:/api/v1/qc-statistical-limits
   * @secure
   */
  export namespace QcStatisticalLimitsControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcStatisticalLimitsDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcStatisticalLimits;
  }

  /**
   * No description
   * @tags qcStatisticalLimits
   * @name QcStatisticalLimitsControllerFindAll
   * @summary Get all qcStatisticalLimitss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-statistical-limits
   * @secure
   */
  export namespace QcStatisticalLimitsControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcStatisticalLimitsControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcStatisticalLimits[];
    };
  }

  /**
   * No description
   * @tags qcStatisticalLimits
   * @name QcStatisticalLimitsControllerFindOne
   * @summary Get a qcStatisticalLimits by id
   * @request GET:/api/v1/qc-statistical-limits/{id}
   * @secure
   */
  export namespace QcStatisticalLimitsControllerFindOne {
    export type RequestParams = {
      /** QcStatisticalLimitsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcStatisticalLimits;
  }

  /**
   * No description
   * @tags qcStatisticalLimits
   * @name QcStatisticalLimitsControllerUpdate
   * @summary Update a qcStatisticalLimits
   * @request PUT:/api/v1/qc-statistical-limits/{id}
   * @secure
   */
  export namespace QcStatisticalLimitsControllerUpdate {
    export type RequestParams = {
      /** QcStatisticalLimitsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcStatisticalLimitsDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcStatisticalLimits;
  }

  /**
   * No description
   * @tags qcStatisticalLimits
   * @name QcStatisticalLimitsControllerRemove
   * @summary Delete a qcStatisticalLimits
   * @request DELETE:/api/v1/qc-statistical-limits/{id}
   * @secure
   */
  export namespace QcStatisticalLimitsControllerRemove {
    export type RequestParams = {
      /** QcStatisticalLimitsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags qcType
   * @name QcTypeControllerCreate
   * @summary Create a new qcType
   * @request POST:/api/v1/qc-type
   * @secure
   */
  export namespace QcTypeControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcType;
  }

  /**
   * No description
   * @tags qcType
   * @name QcTypeControllerFindAll
   * @summary Get all qcTypes with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/qc-type
   * @secure
   */
  export namespace QcTypeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: QcTypeControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: QcType[];
    };
  }

  /**
   * No description
   * @tags qcType
   * @name QcTypeControllerFindOne
   * @summary Get a qcType by id
   * @request GET:/api/v1/qc-type/{id}
   * @secure
   */
  export namespace QcTypeControllerFindOne {
    export type RequestParams = {
      /** QcTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcType;
  }

  /**
   * No description
   * @tags qcType
   * @name QcTypeControllerUpdate
   * @summary Update a qcType
   * @request PUT:/api/v1/qc-type/{id}
   * @secure
   */
  export namespace QcTypeControllerUpdate {
    export type RequestParams = {
      /** QcTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcTypeDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcType;
  }

  /**
   * No description
   * @tags qcType
   * @name QcTypeControllerRemove
   * @summary Delete a qcType
   * @request DELETE:/api/v1/qc-type/{id}
   * @secure
   */
  export namespace QcTypeControllerRemove {
    export type RequestParams = {
      /** QcTypeId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags assay
   * @name AssayControllerCreate
   * @summary Create a new assay
   * @request POST:/api/v1/assay
   * @secure
   */
  export namespace AssayControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAssayDto;
    export type RequestHeaders = {};
    export type ResponseBody = Assay;
  }

  /**
   * No description
   * @tags assay
   * @name AssayControllerFindAll
   * @summary Get all assays with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/assay
   * @secure
   */
  export namespace AssayControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: AssayControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Assay[];
    };
  }

  /**
   * No description
   * @tags assay
   * @name AssayControllerFindOne
   * @summary Get a assay by id
   * @request GET:/api/v1/assay/{id}
   * @secure
   */
  export namespace AssayControllerFindOne {
    export type RequestParams = {
      /** AssayId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Assay;
  }

  /**
   * No description
   * @tags assay
   * @name AssayControllerUpdate
   * @summary Update a assay
   * @request PUT:/api/v1/assay/{id}
   * @secure
   */
  export namespace AssayControllerUpdate {
    export type RequestParams = {
      /** AssayId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAssayDto;
    export type RequestHeaders = {};
    export type ResponseBody = Assay;
  }

  /**
   * No description
   * @tags assay
   * @name AssayControllerRemove
   * @summary Delete a assay
   * @request DELETE:/api/v1/assay/{id}
   * @secure
   */
  export namespace AssayControllerRemove {
    export type RequestParams = {
      /** AssayId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags pivotedAssayResults
   * @name PivotedAssayResultsControllerCreate
   * @summary Create a new pivotedAssayResults
   * @request POST:/api/v1/pivoted-assay-results
   * @secure
   */
  export namespace PivotedAssayResultsControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePivotedAssayResultsDto;
    export type RequestHeaders = {};
    export type ResponseBody = PivotedAssayResults;
  }

  /**
   * No description
   * @tags pivotedAssayResults
   * @name PivotedAssayResultsControllerFindAll
   * @summary Get all pivotedAssayResultss with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pivoted-assay-results
   * @secure
   */
  export namespace PivotedAssayResultsControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PivotedAssayResultsControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PivotedAssayResults[];
    };
  }

  /**
   * No description
   * @tags pivotedAssayResults
   * @name PivotedAssayResultsControllerFindOne
   * @summary Get a pivotedAssayResults by id
   * @request GET:/api/v1/pivoted-assay-results/{id}
   * @secure
   */
  export namespace PivotedAssayResultsControllerFindOne {
    export type RequestParams = {
      /** PivotedAssayResultsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PivotedAssayResults;
  }

  /**
   * No description
   * @tags pivotedAssayResults
   * @name PivotedAssayResultsControllerUpdate
   * @summary Update a pivotedAssayResults
   * @request PUT:/api/v1/pivoted-assay-results/{id}
   * @secure
   */
  export namespace PivotedAssayResultsControllerUpdate {
    export type RequestParams = {
      /** PivotedAssayResultsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePivotedAssayResultsDto;
    export type RequestHeaders = {};
    export type ResponseBody = PivotedAssayResults;
  }

  /**
   * No description
   * @tags pivotedAssayResults
   * @name PivotedAssayResultsControllerRemove
   * @summary Delete a pivotedAssayResults
   * @request DELETE:/api/v1/pivoted-assay-results/{id}
   * @secure
   */
  export namespace PivotedAssayResultsControllerRemove {
    export type RequestParams = {
      /** PivotedAssayResultsId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags pivotedXrfResult
   * @name PivotedXrfResultControllerCreate
   * @summary Create a new pivotedXrfResult
   * @request POST:/api/v1/pivoted-xrf-result
   * @secure
   */
  export namespace PivotedXrfResultControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePivotedXrfResultDto;
    export type RequestHeaders = {};
    export type ResponseBody = PivotedXrfResult;
  }

  /**
   * No description
   * @tags pivotedXrfResult
   * @name PivotedXrfResultControllerFindAll
   * @summary Get all pivotedXrfResults with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pivoted-xrf-result
   * @secure
   */
  export namespace PivotedXrfResultControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PivotedXrfResultControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PivotedXrfResult[];
    };
  }

  /**
   * No description
   * @tags pivotedXrfResult
   * @name PivotedXrfResultControllerFindOne
   * @summary Get a pivotedXrfResult by id
   * @request GET:/api/v1/pivoted-xrf-result/{id}
   * @secure
   */
  export namespace PivotedXrfResultControllerFindOne {
    export type RequestParams = {
      /** PivotedXrfResultId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PivotedXrfResult;
  }

  /**
   * No description
   * @tags pivotedXrfResult
   * @name PivotedXrfResultControllerUpdate
   * @summary Update a pivotedXrfResult
   * @request PUT:/api/v1/pivoted-xrf-result/{id}
   * @secure
   */
  export namespace PivotedXrfResultControllerUpdate {
    export type RequestParams = {
      /** PivotedXrfResultId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePivotedXrfResultDto;
    export type RequestHeaders = {};
    export type ResponseBody = PivotedXrfResult;
  }

  /**
   * No description
   * @tags pivotedXrfResult
   * @name PivotedXrfResultControllerRemove
   * @summary Delete a pivotedXrfResult
   * @request DELETE:/api/v1/pivoted-xrf-result/{id}
   * @secure
   */
  export namespace PivotedXrfResultControllerRemove {
    export type RequestParams = {
      /** PivotedXrfResultId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags xrf
   * @name XrfControllerCreate
   * @summary Create a new xrf
   * @request POST:/api/v1/xrf
   * @secure
   */
  export namespace XrfControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateXrfDto;
    export type RequestHeaders = {};
    export type ResponseBody = Xrf;
  }

  /**
   * No description
   * @tags xrf
   * @name XrfControllerFindAll
   * @summary Get all xrfs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/xrf
   * @secure
   */
  export namespace XrfControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: XrfControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Xrf[];
    };
  }

  /**
   * No description
   * @tags xrf
   * @name XrfControllerFindOne
   * @summary Get a xrf by id
   * @request GET:/api/v1/xrf/{id}
   * @secure
   */
  export namespace XrfControllerFindOne {
    export type RequestParams = {
      /** XrfId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Xrf;
  }

  /**
   * No description
   * @tags xrf
   * @name XrfControllerUpdate
   * @summary Update a xrf
   * @request PUT:/api/v1/xrf/{id}
   * @secure
   */
  export namespace XrfControllerUpdate {
    export type RequestParams = {
      /** XrfId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateXrfDto;
    export type RequestHeaders = {};
    export type ResponseBody = Xrf;
  }

  /**
   * No description
   * @tags xrf
   * @name XrfControllerRemove
   * @summary Delete a xrf
   * @request DELETE:/api/v1/xrf/{id}
   * @secure
   */
  export namespace XrfControllerRemove {
    export type RequestParams = {
      /** XrfId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags xrfHeader
   * @name XrfHeaderControllerCreate
   * @summary Create a new xrfHeader
   * @request POST:/api/v1/xrf-header
   * @secure
   */
  export namespace XrfHeaderControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateXrfHeaderDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfHeader;
  }

  /**
   * No description
   * @tags xrfHeader
   * @name XrfHeaderControllerFindAll
   * @summary Get all xrfHeaders with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/xrf-header
   * @secure
   */
  export namespace XrfHeaderControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: XrfHeaderControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: XrfHeader[];
    };
  }

  /**
   * No description
   * @tags xrfHeader
   * @name XrfHeaderControllerFindOne
   * @summary Get a xrfHeader by id
   * @request GET:/api/v1/xrf-header/{id}
   * @secure
   */
  export namespace XrfHeaderControllerFindOne {
    export type RequestParams = {
      /** XrfHeaderId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = XrfHeader;
  }

  /**
   * No description
   * @tags xrfHeader
   * @name XrfHeaderControllerUpdate
   * @summary Update a xrfHeader
   * @request PUT:/api/v1/xrf-header/{id}
   * @secure
   */
  export namespace XrfHeaderControllerUpdate {
    export type RequestParams = {
      /** XrfHeaderId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateXrfHeaderDto;
    export type RequestHeaders = {};
    export type ResponseBody = XrfHeader;
  }

  /**
   * No description
   * @tags xrfHeader
   * @name XrfHeaderControllerRemove
   * @summary Delete a xrfHeader
   * @request DELETE:/api/v1/xrf-header/{id}
   * @secure
   */
  export namespace XrfHeaderControllerRemove {
    export type RequestParams = {
      /** XrfHeaderId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags vwQuickDrillPlan
   * @name VwQuickDrillPlanControllerCreate
   * @summary Create a new vwQuickDrillPlan
   * @request POST:/api/v1/vw-quick-drill-plan
   * @secure
   */
  export namespace VwQuickDrillPlanControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVwQuickDrillPlanDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwQuickDrillPlan;
  }

  /**
   * No description
   * @tags vwQuickDrillPlan
   * @name VwQuickDrillPlanControllerFindAll
   * @summary Get all vwQuickDrillPlans with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vw-quick-drill-plan
   * @secure
   */
  export namespace VwQuickDrillPlanControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VwQuickDrillPlanControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: VwQuickDrillPlan[];
    };
  }

  /**
   * No description
   * @tags vwQuickDrillPlan
   * @name VwQuickDrillPlanControllerFindOne
   * @summary Get a vwQuickDrillPlan by id
   * @request GET:/api/v1/vw-quick-drill-plan/{id}
   * @secure
   */
  export namespace VwQuickDrillPlanControllerFindOne {
    export type RequestParams = {
      /** VwQuickDrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VwQuickDrillPlan;
  }

  /**
   * No description
   * @tags vwQuickDrillPlan
   * @name VwQuickDrillPlanControllerUpdate
   * @summary Update a vwQuickDrillPlan
   * @request PUT:/api/v1/vw-quick-drill-plan/{id}
   * @secure
   */
  export namespace VwQuickDrillPlanControllerUpdate {
    export type RequestParams = {
      /** VwQuickDrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVwQuickDrillPlanDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwQuickDrillPlan;
  }

  /**
   * No description
   * @tags vwQuickDrillPlan
   * @name VwQuickDrillPlanControllerRemove
   * @summary Delete a vwQuickDrillPlan
   * @request DELETE:/api/v1/vw-quick-drill-plan/{id}
   * @secure
   */
  export namespace VwQuickDrillPlanControllerRemove {
    export type RequestParams = {
      /** VwQuickDrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags vwCollar
   * @name VwCollarControllerCreate
   * @summary Create a new vwCollar
   * @request POST:/api/v1/vw-collar
   * @secure
   */
  export namespace VwCollarControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVwCollarDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwCollar;
  }

  /**
   * No description
   * @tags vwCollar
   * @name VwCollarControllerFindAll
   * @summary Get all vwCollars with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vw-collar
   * @secure
   */
  export namespace VwCollarControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VwCollarControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: VwCollar[];
    };
  }

  /**
   * No description
   * @tags vwCollar
   * @name VwCollarControllerFindOne
   * @summary Get a vwCollar by id
   * @request GET:/api/v1/vw-collar/{id}
   * @secure
   */
  export namespace VwCollarControllerFindOne {
    export type RequestParams = {
      /** VwCollarId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VwCollar;
  }

  /**
   * No description
   * @tags vwCollar
   * @name VwCollarControllerUpdate
   * @summary Update a vwCollar
   * @request PUT:/api/v1/vw-collar/{id}
   * @secure
   */
  export namespace VwCollarControllerUpdate {
    export type RequestParams = {
      /** VwCollarId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVwCollarDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwCollar;
  }

  /**
   * No description
   * @tags vwCollar
   * @name VwCollarControllerRemove
   * @summary Delete a vwCollar
   * @request DELETE:/api/v1/vw-collar/{id}
   * @secure
   */
  export namespace VwCollarControllerRemove {
    export type RequestParams = {
      /** VwCollarId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags vwQuickDrillHole
   * @name VwQuickDrillHoleControllerCreate
   * @summary Create a new vwQuickDrillHole
   * @request POST:/api/v1/vw-quick-drill-hole
   * @secure
   */
  export namespace VwQuickDrillHoleControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVwQuickDrillHoleDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwQuickDrillHole;
  }

  /**
   * No description
   * @tags vwQuickDrillHole
   * @name VwQuickDrillHoleControllerFindAll
   * @summary Get all vwQuickDrillHoles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vw-quick-drill-hole
   * @secure
   */
  export namespace VwQuickDrillHoleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VwQuickDrillHoleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: VwQuickDrillHole[];
    };
  }

  /**
   * No description
   * @tags vwQuickDrillHole
   * @name VwQuickDrillHoleControllerFindOne
   * @summary Get a vwQuickDrillHole by id
   * @request GET:/api/v1/vw-quick-drill-hole/{id}
   * @secure
   */
  export namespace VwQuickDrillHoleControllerFindOne {
    export type RequestParams = {
      /** VwQuickDrillHoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VwQuickDrillHole;
  }

  /**
   * No description
   * @tags vwQuickDrillHole
   * @name VwQuickDrillHoleControllerUpdate
   * @summary Update a vwQuickDrillHole
   * @request PUT:/api/v1/vw-quick-drill-hole/{id}
   * @secure
   */
  export namespace VwQuickDrillHoleControllerUpdate {
    export type RequestParams = {
      /** VwQuickDrillHoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVwQuickDrillHoleDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwQuickDrillHole;
  }

  /**
   * No description
   * @tags vwQuickDrillHole
   * @name VwQuickDrillHoleControllerRemove
   * @summary Delete a vwQuickDrillHole
   * @request DELETE:/api/v1/vw-quick-drill-hole/{id}
   * @secure
   */
  export namespace VwQuickDrillHoleControllerRemove {
    export type RequestParams = {
      /** VwQuickDrillHoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags vwDrillPlan
   * @name VwDrillPlanControllerCreate
   * @summary Create a new vwDrillPlan
   * @request POST:/api/v1/vw-drill-plan
   * @secure
   */
  export namespace VwDrillPlanControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateVwDrillPlanDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwDrillPlan;
  }

  /**
   * No description
   * @tags vwDrillPlan
   * @name VwDrillPlanControllerFindAll
   * @summary Get all vwDrillPlans with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/vw-drill-plan
   * @secure
   */
  export namespace VwDrillPlanControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: VwDrillPlanControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: VwDrillPlan[];
    };
  }

  /**
   * No description
   * @tags vwDrillPlan
   * @name VwDrillPlanControllerFindOne
   * @summary Get a vwDrillPlan by id
   * @request GET:/api/v1/vw-drill-plan/{id}
   * @secure
   */
  export namespace VwDrillPlanControllerFindOne {
    export type RequestParams = {
      /** VwDrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = VwDrillPlan;
  }

  /**
   * No description
   * @tags vwDrillPlan
   * @name VwDrillPlanControllerUpdate
   * @summary Update a vwDrillPlan
   * @request PUT:/api/v1/vw-drill-plan/{id}
   * @secure
   */
  export namespace VwDrillPlanControllerUpdate {
    export type RequestParams = {
      /** VwDrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateVwDrillPlanDto;
    export type RequestHeaders = {};
    export type ResponseBody = VwDrillPlan;
  }

  /**
   * No description
   * @tags vwDrillPlan
   * @name VwDrillPlanControllerRemove
   * @summary Delete a vwDrillPlan
   * @request DELETE:/api/v1/vw-drill-plan/{id}
   * @secure
   */
  export namespace VwDrillPlanControllerRemove {
    export type RequestParams = {
      /** VwDrillPlanId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags uiDrillHole
   * @name UiDrillHoleControllerFindAll
   * @summary Get all uiDrillHoles with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/ui-drill-hole
   * @secure
   */
  export namespace UiDrillHoleControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: UiDrillHoleControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: UiDrillHole[];
    };
  }

  /**
   * No description
   * @tags uiDrillHole
   * @name UiDrillHoleControllerFindOne
   * @summary Get a uiDrillHole by id
   * @request GET:/api/v1/ui-drill-hole/{id}
   * @secure
   */
  export namespace UiDrillHoleControllerFindOne {
    export type RequestParams = {
      /** UiDrillHoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UiDrillHole;
  }

  /**
   * No description
   * @tags uiDrillHole
   * @name UiDrillHoleControllerUpdate
   * @summary Update a uiDrillHole
   * @request PUT:/api/v1/ui-drill-hole/{id}
   * @secure
   */
  export namespace UiDrillHoleControllerUpdate {
    export type RequestParams = {
      /** UiDrillHoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUiDrillHoleDto;
    export type RequestHeaders = {};
    export type ResponseBody = UiDrillHole;
  }

  /**
   * No description
   * @tags uiDrillHole
   * @name UiDrillHoleControllerRemove
   * @summary Delete a uiDrillHole
   * @request DELETE:/api/v1/ui-drill-hole/{id}
   * @secure
   */
  export namespace UiDrillHoleControllerRemove {
    export type RequestParams = {
      /** UiDrillHoleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags uiDrillHole
   * @name UiDrillHoleControllerGetSectionVersion
   * @summary Get section version information for an entity
   * @request GET:/api/v1/ui-drill-hole/section-version/{entityId}
   * @secure
   */
  export namespace UiDrillHoleControllerGetSectionVersion {
    export type RequestParams = {
      /** Entity ID (UUID) */
      entityId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SectionVersionDto[];
  }

  /**
   * No description
   * @tags uiAllSamples
   * @name UiAllSamplesControllerCreate
   * @summary Create a new uiAllSamples
   * @request POST:/api/v1/ui-all-samples
   * @secure
   */
  export namespace UiAllSamplesControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateUiAllSamplesDto;
    export type RequestHeaders = {};
    export type ResponseBody = UiAllSamples;
  }

  /**
   * No description
   * @tags uiAllSamples
   * @name UiAllSamplesControllerFindAll
   * @summary Get all uiAllSampless with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/ui-all-samples
   * @secure
   */
  export namespace UiAllSamplesControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: UiAllSamplesControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: UiAllSamples[];
    };
  }

  /**
   * No description
   * @tags uiAllSamples
   * @name UiAllSamplesControllerFindOne
   * @summary Get a uiAllSamples by id
   * @request GET:/api/v1/ui-all-samples/{id}
   * @secure
   */
  export namespace UiAllSamplesControllerFindOne {
    export type RequestParams = {
      /** UiAllSamplesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UiAllSamples;
  }

  /**
   * No description
   * @tags uiAllSamples
   * @name UiAllSamplesControllerUpdate
   * @summary Update a uiAllSamples
   * @request PUT:/api/v1/ui-all-samples/{id}
   * @secure
   */
  export namespace UiAllSamplesControllerUpdate {
    export type RequestParams = {
      /** UiAllSamplesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateUiAllSamplesDto;
    export type RequestHeaders = {};
    export type ResponseBody = UiAllSamples;
  }

  /**
   * No description
   * @tags uiAllSamples
   * @name UiAllSamplesControllerRemove
   * @summary Delete a uiAllSamples
   * @request DELETE:/api/v1/ui-all-samples/{id}
   * @secure
   */
  export namespace UiAllSamplesControllerRemove {
    export type RequestParams = {
      /** UiAllSamplesId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Returns all QAQC insertion rules for the specified laboratory code
   * @tags Custom QAQC Insertion Rules
   * @name QaqcInsertionRulesControllerFindByLaboratory
   * @summary Fetch QAQC insertion rules by laboratory
   * @request GET:/api/v1/api/qaqc-insertion-rules/{laboratory}
   * @secure
   */
  export namespace QaqcInsertionRulesControllerFindByLaboratory {
    export type RequestParams = {
      /** Laboratory code (e.g., "ALS", "SGS") */
      laboratory: string;
    };
    export type RequestQuery = {
      /** Include inactive rules in results (default: false) */
      includeInactive?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRule[];
  }

  /**
   * @description Creates a new quality control sample insertion rule for a laboratory
   * @tags Custom QAQC Insertion Rules
   * @name QaqcInsertionRulesControllerCreate
   * @summary Create new QAQC insertion rule
   * @request POST:/api/v1/api/qaqc-insertion-rules
   * @secure
   */
  export namespace QaqcInsertionRulesControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateQcInsertionRuleDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRule;
  }

  /**
   * @description Updates an existing quality control sample insertion rule
   * @tags Custom QAQC Insertion Rules
   * @name QaqcInsertionRulesControllerUpdate
   * @summary Update QAQC insertion rule
   * @request PUT:/api/v1/api/qaqc-insertion-rules/{id}
   * @secure
   */
  export namespace QaqcInsertionRulesControllerUpdate {
    export type RequestParams = {
      /** QCInsertionRuleId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateQcInsertionRuleDto;
    export type RequestHeaders = {};
    export type ResponseBody = QcInsertionRule;
  }

  /**
   * @description Executes QAQC.sp_CalculateDuplicateRSD to calculate Relative Percent Difference (RPD) and Relative Standard Deviation (RSD) for duplicate samples. Returns base columns plus dynamic element-specific columns: - Base columns: DuplicateSampleId, OriginalSampleId, SampledDt, LabCode, BatchNo - Dynamic columns: {Element}_RPD, {Element}_RSD, {Element}_OriginalValue, {Element}_DuplicateValue for each element Used for: - Duplicate QC performance assessment - Precision monitoring by element - Lab precision comparison - Batch precision validation
   * @tags QAQC - Duplicate Precision
   * @name SpCalculateDuplicateRsdControllerExecute
   * @summary Calculate duplicate precision metrics (RPD/RSD)
   * @request POST:/api/v1/sp-calculate-duplicate-rsd/execute
   * @secure
   */
  export namespace SpCalculateDuplicateRsdControllerExecute {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = {
      /**
       * Filter by specific batch number
       * @example "AB12345"
       */
      BatchNo?: string;
      /**
       * Filter by laboratory code
       * @example "ALS"
       */
      LabCode?: string;
      /**
       * Filter by element (comma-separated for multiple)
       * @example "Au,Cu,Ag"
       */
      Element?: string;
      /**
       * Start date filter (YYYY-MM-DD)
       * @format date
       * @example "2025-01-01"
       */
      DateFrom?: string;
      /**
       * End date filter (YYYY-MM-DD)
       * @format date
       * @example "2025-12-31"
       */
      DateTo?: string;
    };
    export type RequestHeaders = {};
    export type ResponseBody = SpCalculateDuplicateRsd[];
  }

  /**
   * @description Executes QAQC.sp_CalculateDuplicateRSD with pagination support. Use query parameters to filter results.
   * @tags QAQC - Duplicate Precision
   * @name SpCalculateDuplicateRsdControllerFindAll
   * @summary Calculate duplicate precision metrics with pagination
   * @request GET:/api/v1/sp-calculate-duplicate-rsd
   * @secure
   */
  export namespace SpCalculateDuplicateRsdControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page number (starts at 1)
       * @min 1
       * @default 1
       * @example 1
       */
      page?: number;
      /**
       * Number of records per page
       * @min 1
       * @max 1000000
       * @default 10
       * @example 50
       */
      take?: number;
      /** @default "ASC" */
      order?: SpCalculateDuplicateRsdControllerFindAllParamsOrderEnum;
      search?: string;
      filters?: string;
      sorts?: string;
      /** End date (YYYY-MM-DD) */
      DateTo?: string;
      /** Start date (YYYY-MM-DD) */
      DateFrom?: string;
      /** Filter by element(s) */
      Element?: string;
      /** Filter by lab code */
      LabCode?: string;
      /** Filter by batch number */
      BatchNo?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpCalculateDuplicateRsd[];
  }

  /**
   * @description Executes QAQC.sp_GetGradeRange to retrieve grade range classifications. Grade ranges define: - Low/Medium/High grade bins for elements - Grade-based QC acceptance criteria - Element-specific thresholds Used for: - QC filtering by sample grade - Duplicate acceptance criteria (grade-dependent RPD thresholds) - Detection limit configurations - Grade-based reporting
   * @tags QAQC - Grade Ranges
   * @name SpGetGradeRangeControllerExecute
   * @summary Get grade range classifications
   * @request POST:/api/v1/sp-get-grade-range/execute
   * @secure
   */
  export namespace SpGetGradeRangeControllerExecute {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = {
      /**
       * Filter by specific element
       * @example "Au"
       */
      Element?: string;
      /**
       * Filter by laboratory code (NULL = applies to all labs)
       * @example "ALS"
       */
      LabCode?: string;
      /**
       * Filter by type (e.g., GRADE_BIN, DETECTION_LIMIT)
       * @example "GRADE_BIN"
       */
      FilterType?: string;
      /**
       * Date to check active ranges (defaults to current date)
       * @format date
       * @example "2025-01-01"
       */
      AsOfDate?: string;
    };
    export type RequestHeaders = {};
    export type ResponseBody = SpGetGradeRange[];
  }

  /**
   * @description Executes QAQC.sp_GetGradeRange with pagination support. Use query parameters to filter results.
   * @tags QAQC - Grade Ranges
   * @name SpGetGradeRangeControllerFindAll
   * @summary Get grade range classifications with pagination
   * @request GET:/api/v1/sp-get-grade-range
   * @secure
   */
  export namespace SpGetGradeRangeControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page number (starts at 1)
       * @min 1
       * @default 1
       * @example 1
       */
      page?: number;
      /**
       * Number of records per page
       * @min 1
       * @max 1000000
       * @default 10
       * @example 50
       */
      take?: number;
      /** @default "ASC" */
      order?: SpGetGradeRangeControllerFindAllParamsOrderEnum;
      search?: string;
      filters?: string;
      sorts?: string;
      /** Filter by type */
      FilterType?: string;
      /** Filter by lab code */
      LabCode?: string;
      /** Filter by element */
      Element?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetGradeRange[];
  }

  /**
   * @description Retrieves only currently active grade ranges for the specified element based on EffectiveDt and ExpiryDt.
   * @tags QAQC - Grade Ranges
   * @name SpGetGradeRangeControllerGetActiveRanges
   * @summary Get active grade ranges for an element
   * @request GET:/api/v1/sp-get-grade-range/active/{element}
   * @secure
   */
  export namespace SpGetGradeRangeControllerGetActiveRanges {
    export type RequestParams = {
      /**
       * Element symbol (e.g., Au, Cu)
       * @example "Au"
       */
      element: string;
    };
    export type RequestQuery = {
      /** Optional lab code filter */
      labCode?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetGradeRange[];
  }

  /**
   * @description Determines which grade range (Low/Medium/High) a specific assay value falls into for an element.
   * @tags QAQC - Grade Ranges
   * @name SpGetGradeRangeControllerClassifyGrade
   * @summary Classify a grade value into its range
   * @request GET:/api/v1/sp-get-grade-range/classify/{element}/{value}
   * @secure
   */
  export namespace SpGetGradeRangeControllerClassifyGrade {
    export type RequestParams = {
      /**
       * Element symbol
       * @example "Au"
       */
      element: string;
      /**
       * Grade value to classify
       * @example "1.25"
       */
      value: number;
    };
    export type RequestQuery = {
      /** Optional lab code filter */
      labCode?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetGradeRange;
  }

  /**
   * No description
   * @tags spGetHoleValidation
   * @name SpGetHoleValidationControllerFindAll
   * @summary Execute sp_GetHoleValidation stored procedure with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sp-get-hole-validation
   * @secure
   */
  export namespace SpGetHoleValidationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SpGetHoleValidationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SpGetHoleValidation[];
    };
  }

  /**
   * No description
   * @tags spGetHoleValidation
   * @name SpGetHoleValidationControllerFindAllRaw
   * @summary Execute sp_GetHoleValidation stored procedure and return all results
   * @request GET:/api/v1/sp-get-hole-validation/raw
   * @secure
   */
  export namespace SpGetHoleValidationControllerFindAllRaw {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetHoleValidation[];
  }

  /**
   * @description Retrieves aggregated QC metrics for dashboard visualization. **Returns Two Result Sets:** 1. **Time Series Data:** - QC metrics aggregated by period (daily/weekly/monthly/batch) - Grouped by element and QC type - Includes failure rates, Z-Scores (standards), RPD (duplicates), blank values 2. **Summary Statistics:** - Overall QC sample count - Average failure rate - Average Z-Score for standards - Average RPD for duplicates - Number of active labs - Number of elements tested - Date range information **Aggregation Levels:** - `DAILY`: Aggregate by calendar day - `WEEKLY`: Aggregate by week (Monday start) - `MONTHLY`: Aggregate by calendar month - `BATCH`: Aggregate by lab batch number **Use Cases:** - Executive QC dashboards - Laboratory performance monitoring - Trend analysis over time - Multi-lab comparison - Element-specific QC tracking **Metrics Included:** - Pass/Warn/Fail counts - Failure rate percentages - Z-Score statistics (for standards) - RPD statistics (for duplicates) - Blank contamination levels
   * @tags QAQC - Global Dashboard
   * @name SpGlobalDashboardControllerExecute
   * @summary Get global QAQC dashboard data
   * @request POST:/api/v1/qaqc/global-dashboard
   * @secure
   */
  export namespace SpGlobalDashboardControllerExecute {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SpGlobalDashboardRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpGlobalDashboardResponseDto;
  }

  /**
   * No description
   * @tags spGetHoleValidationEnhanced
   * @name SpGetHoleValidationEnhancedControllerFindAll
   * @summary Execute sp_GetHoleValidation_Enhanced stored procedure with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/sp-get-hole-validation-enhanced
   * @secure
   */
  export namespace SpGetHoleValidationEnhancedControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: SpGetHoleValidationEnhancedControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: SpGetHoleValidationEnhanced[];
    };
  }

  /**
   * No description
   * @tags spGetHoleValidationEnhanced
   * @name SpGetHoleValidationEnhancedControllerFindAllRaw
   * @summary Execute sp_GetHoleValidation_Enhanced stored procedure and return all results
   * @request GET:/api/v1/sp-get-hole-validation-enhanced/raw
   * @secure
   */
  export namespace SpGetHoleValidationEnhancedControllerFindAllRaw {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetHoleValidationEnhanced[];
  }

  /**
   * @description Executes sp_GetGlobalCharts to retrieve three types of QAQC chart data: **Result Set 1: Shewhart Control Chart Data** - Standards measurements with control limits (UCL, UWL, LWL, LCL) - Control status monitoring (In Control, Warning, Out of Control) - Time series data for quality control charts **Result Set 2: Duplicate Correlation Data** - Original vs. duplicate sample values - Precision metrics (absolute and relative differences) - Scatter plot data for duplicate analysis **Result Set 3: Bias Trend Data** - Monthly bias aggregations by laboratory - Average bias, standard deviation, and sample counts - Trend analysis for laboratory performance monitoring **Parameters:** - StartDate/EndDate: Define the analysis period (required) - StandardId: Filter by specific standard reference (optional) - Element: Chemical element to analyze (default: Au - Gold) - LabCode: Filter by laboratory code (optional)
   * @tags QAQC - Global Charts
   * @name SpGetGlobalChartsControllerExecute
   * @summary Get comprehensive QAQC charts data
   * @request POST:/api/v1/qaqc/global-charts
   * @secure
   */
  export namespace SpGetGlobalChartsControllerExecute {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = SpGetGlobalChartsRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetGlobalChartsResponseDto;
  }

  /**
   * @description Generates a unique dispatch number for a laboratory. **Dispatch Number Format:** - Pattern: {LabCode}_{Year}_{SequenceNo} - Example: ALS_2025_0001 - Sequence auto-increments for each lab/year combination **How It Works:** - Queries existing dispatch numbers for the lab and current year - Finds the maximum sequence number - Increments and returns new number - Thread-safe using database locks **When to Use:** - Typically called automatically by sp_CreateLabDispatch - Can be used for pre-generating numbers if needed - Useful for testing dispatch number formats **Important Notes:** - Each call generates a NEW unique number - Numbers are not reserved - use immediately - Gaps in sequence are possible if dispatch creation fails
   * @tags Sample - Lab Dispatch Utilities
   * @name SpGenerateDispatchNumberControllerGenerate
   * @summary Generate unique dispatch number
   * @request POST:/api/v1/sample/lab-dispatch/generate-number
   * @secure
   */
  export namespace SpGenerateDispatchNumberControllerGenerate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GenerateDispatchNumberRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = GenerateDispatchNumberResponseDto;
  }

  /**
   * @description Creates a new lab dispatch with auto-generated dispatch number. **Dispatch Number Format:** {LabCode}_{Year}_{SequenceNo} Example: ALS_2025_0001 **Transaction Behavior:** - Atomically creates dispatch record - Generates unique dispatch number using sequence - Returns row version for optimistic concurrency control - Rolls back on any error **Use Cases:** - Creating sample dispatch for laboratory submission - Tracking sample shipments to external labs - Managing drill hole sample logistics **Next Steps:** After creating a dispatch: 1. Use the returned `dispatchNumber` for tracking 2. Save the `rowVersion` for future updates 3. Add samples using POST /sample/dispatch/{id}/samples 4. Update status using PATCH /sample/dispatch/{id}/status
   * @tags Sample - Lab Dispatch
   * @name SpCreateLabDispatchControllerCreate
   * @summary Create new lab dispatch
   * @request POST:/api/v1/sample/lab-dispatch
   * @secure
   */
  export namespace SpCreateLabDispatchControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLabDispatchRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = CreateLabDispatchResponseDto;
  }

  /**
   * @description Retrieves all lab dispatches for a specific drill hole/collar. **Response Structure:** Each dispatch includes: - Header information (dispatch number, status, dates, etc.) - Nested samples as JSON array (SamplesJson field) - Sample details (sample name, depths, weight, type, status) **Use Cases:** - View complete dispatch history for a drill hole - Track sample shipment status - Audit dispatch and sample tracking - Generate dispatch reports **Ordering:** Results are ordered by: 1. Dispatch date (descending - most recent first) 2. Created date (descending) **JSON Sub-query:** The `SamplesJson` field contains an array of samples: ```json { "SampleId": "...", "SampleNm": "...", "DepthFrom": 10.5, "DepthTo": 11.0, "SampleWeight": 2.5, "SampleType": "CORE", "DispatchSequence": 1, "DispatchStatus": "Pending" } ```
   * @tags Sample - Lab Dispatch Queries
   * @name SpGetLabDispatchByCollarControllerGetByCollar
   * @summary Get lab dispatches by collar
   * @request POST:/api/v1/sample/lab-dispatch/by-collar
   * @secure
   */
  export namespace SpGetLabDispatchByCollarControllerGetByCollar {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GetLabDispatchByCollarRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetLabDispatchByCollar[];
  }

  /**
   * @description Updates lab dispatch status with optimistic concurrency control. **Optimistic Locking:** - Requires current row version to prevent concurrent updates - Returns new row version after successful update - Throws 409 Conflict if row version doesn't match **Status Workflow:** ``` Draft → Submitted → Received → Complete ↓         ↓         ↓ Cancelled (terminal) ``` **Validation Rules:** - Cannot modify completed dispatches - Some status transitions may be restricted - Lab received date is automatically set when status becomes 'Received' **Use Cases:** - Mark dispatch as submitted when ready to send - Update to received when lab confirms receipt - Mark as complete when analysis is finished - Cancel dispatch if no longer needed **After Status Update:** - Save the returned `newRowVersion` for next update - Dispatch may trigger automated notifications - Lab received date updates automatically
   * @tags Sample - Lab Dispatch
   * @name SpUpdateLabDispatchStatusControllerUpdateStatus
   * @summary Update dispatch status
   * @request PATCH:/api/v1/sample/lab-dispatch/{id}/status
   * @secure
   */
  export namespace SpUpdateLabDispatchStatusControllerUpdateStatus {
    export type RequestParams = {
      /**
       * Lab dispatch ID
       * @format uuid
       * @example "550e8400-e29b-41d4-a716-446655440000"
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLabDispatchStatusRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = UpdateLabDispatchStatusResponseDto;
  }

  /**
   * @description Soft deletes a lab dispatch and all associated sample dispatches. **Soft Delete Behavior:** - Sets ActiveInd = 0 (marks as inactive) - Records remain in database for audit trail - Associated sample dispatches also soft deleted - Can potentially be restored by database administrator **Optimistic Locking:** - Requires current row version to prevent conflicts - Throws 409 Conflict if row version doesn't match - Prevents accidental deletion of modified records **What Gets Deleted:** - Lab dispatch record (soft deleted) - All associated sample dispatch records (soft deleted) - Sample tracking updated (dispatch count decremented) **Use Cases:** - Cancel a dispatch that was created in error - Remove draft dispatches no longer needed - Clean up test/duplicate dispatches **Important Notes:** - This is irreversible through the API (requires DB admin to restore) - Dispatch must not be in 'Complete' status - Associated samples are unaffected (only the dispatch linkage is removed)
   * @tags Sample - Lab Dispatch
   * @name SpDeleteLabDispatchControllerDelete
   * @summary Soft delete lab dispatch
   * @request DELETE:/api/v1/sample/lab-dispatch/{id}
   * @secure
   */
  export namespace SpDeleteLabDispatchControllerDelete {
    export type RequestParams = {
      /**
       * Lab dispatch ID to delete
       * @format uuid
       * @example "550e8400-e29b-41d4-a716-446655440000"
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = DeleteLabDispatchRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Retrieves samples from a drill hole that are eligible for dispatch to a laboratory. **Eligibility Criteria:** - Sample must be in 'Complete' status (RowStatus >= 1) - Sample must be active (not deleted) - Sample must belong to the specified collar/drill hole - Optionally: Sample has not been previously dispatched **Ordering:** Results are ordered by: 1. DepthFrom (ascending - shallowest first) 2. DepthTo (ascending) **Use Cases:** - Select samples for adding to a new dispatch - Identify which samples are ready for laboratory submission - Track sample processing workflow - Generate dispatch preparation lists **Include Already Dispatched:** - `false` (default): Only samples never dispatched or DispatchCount = 0 - `true`: All eligible samples, including previously dispatched ones **Response Fields:** - Sample details (ID, name, depths, weight, type) - Dispatch tracking (last dispatch date, dispatch count, dispatch number) - Sample status information **Typical Workflow:** 1. Call this endpoint to get eligible samples 2. User selects samples to dispatch 3. Create dispatch using POST /sample/lab-dispatch 4. Add selected samples using POST /sample/lab-dispatch/{id}/samples
   * @tags Sample - Lab Dispatch Queries
   * @name SpGetSamplesForDispatchControllerGetEligibleSamples
   * @summary Get samples eligible for dispatch
   * @request POST:/api/v1/sample/lab-dispatch/eligible-samples
   * @secure
   */
  export namespace SpGetSamplesForDispatchControllerGetEligibleSamples {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GetSamplesForDispatchRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = SpGetSamplesForDispatch[];
  }

  /**
   * @description Bulk adds samples to an existing lab dispatch. **Transaction Behavior:** - All-or-nothing operation (atomic) - Validates all samples exist and are eligible - Updates dispatch totals automatically - Assigns dispatch sequence numbers - Rolls back on any error **Sample Eligibility:** - Sample must exist in database - Sample must be in 'Complete' status (RowStatus >= 1) - Sample can be dispatched multiple times if needed **Use Cases:** - Adding core samples to a dispatch for lab analysis - Bulk sample submission to external laboratories - Managing sample logistics and tracking **Input Format:** Comma-separated UUIDs without spaces: `660e8400-e29b-41d4-a716-446655440001,770e8400-e29b-41d4-a716-446655440002` **After Adding Samples:** - Samples are tracked with dispatch number - Dispatch totals are automatically updated - Sample dispatch history is maintained
   * @tags Sample - Lab Dispatch
   * @name SpAddSamplesToDispatchControllerAddSamples
   * @summary Add samples to dispatch
   * @request POST:/api/v1/sample/lab-dispatch/{id}/samples
   * @secure
   */
  export namespace SpAddSamplesToDispatchControllerAddSamples {
    export type RequestParams = {
      /**
       * Lab dispatch ID
       * @format uuid
       * @example "550e8400-e29b-41d4-a716-446655440000"
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = AddSamplesToDispatchRequestDto;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags applicationLog
   * @name ApplicationLogControllerCreate
   * @summary Create a new applicationLog
   * @request POST:/api/v1/application-log
   * @secure
   */
  export namespace ApplicationLogControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateApplicationLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = ApplicationLog;
  }

  /**
   * No description
   * @tags applicationLog
   * @name ApplicationLogControllerFindAll
   * @summary Get all applicationLogs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/application-log
   * @secure
   */
  export namespace ApplicationLogControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ApplicationLogControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: ApplicationLog[];
    };
  }

  /**
   * No description
   * @tags applicationLog
   * @name ApplicationLogControllerFindOne
   * @summary Get a applicationLog by id
   * @request GET:/api/v1/application-log/{id}
   * @secure
   */
  export namespace ApplicationLogControllerFindOne {
    export type RequestParams = {
      /** ApplicationLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ApplicationLog;
  }

  /**
   * No description
   * @tags applicationLog
   * @name ApplicationLogControllerUpdate
   * @summary Update a applicationLog
   * @request PUT:/api/v1/application-log/{id}
   * @secure
   */
  export namespace ApplicationLogControllerUpdate {
    export type RequestParams = {
      /** ApplicationLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateApplicationLogDto;
    export type RequestHeaders = {};
    export type ResponseBody = ApplicationLog;
  }

  /**
   * No description
   * @tags applicationLog
   * @name ApplicationLogControllerRemove
   * @summary Delete a applicationLog
   * @request DELETE:/api/v1/application-log/{id}
   * @secure
   */
  export namespace ApplicationLogControllerRemove {
    export type RequestParams = {
      /** ApplicationLogId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags config
   * @name ConfigControllerCreate
   * @summary Create a new config
   * @request POST:/api/v1/config
   * @secure
   */
  export namespace ConfigControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateConfigDto;
    export type RequestHeaders = {};
    export type ResponseBody = Config;
  }

  /**
   * No description
   * @tags config
   * @name ConfigControllerFindAll
   * @summary Get all configs with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/config
   * @secure
   */
  export namespace ConfigControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: ConfigControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Config[];
    };
  }

  /**
   * No description
   * @tags config
   * @name ConfigControllerFindOne
   * @summary Get a config by id
   * @request GET:/api/v1/config/{id}
   * @secure
   */
  export namespace ConfigControllerFindOne {
    export type RequestParams = {
      /** ConfigId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Config;
  }

  /**
   * No description
   * @tags config
   * @name ConfigControllerUpdate
   * @summary Update a config
   * @request PUT:/api/v1/config/{id}
   * @secure
   */
  export namespace ConfigControllerUpdate {
    export type RequestParams = {
      /** ConfigId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateConfigDto;
    export type RequestHeaders = {};
    export type ResponseBody = Config;
  }

  /**
   * No description
   * @tags config
   * @name ConfigControllerRemove
   * @summary Delete a config
   * @request DELETE:/api/v1/config/{id}
   * @secure
   */
  export namespace ConfigControllerRemove {
    export type RequestParams = {
      /** ConfigId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Returns metadata for all TypeORM-registered entities including name, schema, primary key, and column count.
   * @tags dynamic-crud
   * @name DynamicCrudControllerGetTables
   * @summary List all registered tables
   * @request GET:/api/v1/dynamic-crud/tables
   * @secure
   */
  export namespace DynamicCrudControllerGetTables {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RegisteredTablesResponseDto;
  }

  /**
   * @description Smart CollarId query. If entity has direct CollarId column, filters directly. If entity has ManyToOne relation to a parent with CollarId, joins through the parent. Returns 400 if no CollarId relationship exists.
   * @tags dynamic-crud
   * @name DynamicCrudControllerFindByCollarId
   * @summary Get records by CollarId (direct or joined)
   * @request GET:/api/v1/dynamic-crud/{tableName}/by-collar/{collarId}
   * @secure
   */
  export namespace DynamicCrudControllerFindByCollarId {
    export type RequestParams = {
      /** Entity/table name (e.g., Survey, SurveyLog) */
      tableName: string;
      /** CollarId (UUID) */
      collarId: string;
    };
    export type RequestQuery = {
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Generic FK query. If entity has the FK column directly, filters by it. If entity has ManyToOne relation to a parent with the FK column, joins through the parent. Returns 400 if no relationship exists for the given FK column.
   * @tags dynamic-crud
   * @name DynamicCrudControllerFindByForeignKey
   * @summary Get records by any foreign key column (direct or joined)
   * @request GET:/api/v1/dynamic-crud/{tableName}/by-fk/{fkColumn}/{fkValue}
   * @secure
   */
  export namespace DynamicCrudControllerFindByForeignKey {
    export type RequestParams = {
      /** Entity/table name */
      tableName: string;
      /** Foreign key column name (e.g., CollarId, SurveyId, DrillProgramId) */
      fkColumn: string;
      /** Foreign key value (typically a UUID) */
      fkValue: string;
    };
    export type RequestQuery = {
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Creates or updates multiple records in a single transaction. Automatically chunks to avoid MSSQL 2100 parameter limit. Records with an existing primary key are updated; others are created.
   * @tags dynamic-crud
   * @name DynamicCrudControllerBulkUpsert
   * @summary Bulk upsert records with automatic chunking
   * @request POST:/api/v1/dynamic-crud/{tableName}/bulk-upsert
   * @secure
   */
  export namespace DynamicCrudControllerBulkUpsert {
    export type RequestParams = {
      /** Entity/table name */
      tableName: string;
    };
    export type RequestQuery = {};
    export type RequestBody = BulkUpsertDynamicDto;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description If record exists: updates with optimistic concurrency check (rv). If record does not exist: creates with the provided ID.
   * @tags dynamic-crud
   * @name DynamicCrudControllerUpsert
   * @summary Upsert a record (create or update)
   * @request PUT:/api/v1/dynamic-crud/{tableName}/upsert/{id}
   * @secure
   */
  export namespace DynamicCrudControllerUpsert {
    export type RequestParams = {
      /** Entity/table name */
      tableName: string;
      /** Primary key value (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDynamicRecordDto;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Returns paginated records for the specified table. Supports filter operators (eq, gt, gte, lt, lte, contains, startsWith, endsWith, in) and multi-field sorting.
   * @tags dynamic-crud
   * @name DynamicCrudControllerFindAll
   * @summary Get all records with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/dynamic-crud/{tableName}
   * @secure
   */
  export namespace DynamicCrudControllerFindAll {
    export type RequestParams = {
      /** Entity/table name (e.g., Collar, Survey) */
      tableName: string;
    };
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: DynamicCrudControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Creates a new entity record. Data is validated against entity metadata. Returns the created record with database-generated values (rowversion, etc.).
   * @tags dynamic-crud
   * @name DynamicCrudControllerCreate
   * @summary Create a new record
   * @request POST:/api/v1/dynamic-crud/{tableName}
   * @secure
   */
  export namespace DynamicCrudControllerCreate {
    export type RequestParams = {
      /** Entity/table name */
      tableName: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateDynamicRecordDto;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags dynamic-crud
   * @name DynamicCrudControllerFindOne
   * @summary Get a single record by primary key
   * @request GET:/api/v1/dynamic-crud/{tableName}/{id}
   * @secure
   */
  export namespace DynamicCrudControllerFindOne {
    export type RequestParams = {
      /** Entity/table name */
      tableName: string;
      /** Primary key value (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Updates an existing record. Include rv (rowversion) in data for optimistic concurrency control. Returns the updated record with new rowversion.
   * @tags dynamic-crud
   * @name DynamicCrudControllerUpdate
   * @summary Update a record
   * @request PUT:/api/v1/dynamic-crud/{tableName}/{id}
   * @secure
   */
  export namespace DynamicCrudControllerUpdate {
    export type RequestParams = {
      /** Entity/table name */
      tableName: string;
      /** Primary key value (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateDynamicRecordDto;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Sets ActiveInd = false on the record. Returns 400 if entity has no ActiveInd column.
   * @tags dynamic-crud
   * @name DynamicCrudControllerRemove
   * @summary Soft-delete a record
   * @request DELETE:/api/v1/dynamic-crud/{tableName}/{id}
   * @secure
   */
  export namespace DynamicCrudControllerRemove {
    export type RequestParams = {
      /** Entity/table name */
      tableName: string;
      /** Primary key value (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags lookUpNormalization
   * @name LookUpNormalizationControllerCreate
   * @summary Create a new lookUpNormalization
   * @request POST:/api/v1/look-up-normalization
   * @secure
   */
  export namespace LookUpNormalizationControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateLookUpNormalizationDto;
    export type RequestHeaders = {};
    export type ResponseBody = LookUpNormalization;
  }

  /**
   * No description
   * @tags lookUpNormalization
   * @name LookUpNormalizationControllerFindAll
   * @summary Get all lookUpNormalizations with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/look-up-normalization
   * @secure
   */
  export namespace LookUpNormalizationControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: LookUpNormalizationControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: LookUpNormalization[];
    };
  }

  /**
   * No description
   * @tags lookUpNormalization
   * @name LookUpNormalizationControllerFindOne
   * @summary Get a lookUpNormalization by id
   * @request GET:/api/v1/look-up-normalization/{id}
   * @secure
   */
  export namespace LookUpNormalizationControllerFindOne {
    export type RequestParams = {
      /** LookUpNormalizationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LookUpNormalization;
  }

  /**
   * No description
   * @tags lookUpNormalization
   * @name LookUpNormalizationControllerUpdate
   * @summary Update a lookUpNormalization
   * @request PUT:/api/v1/look-up-normalization/{id}
   * @secure
   */
  export namespace LookUpNormalizationControllerUpdate {
    export type RequestParams = {
      /** LookUpNormalizationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateLookUpNormalizationDto;
    export type RequestHeaders = {};
    export type ResponseBody = LookUpNormalization;
  }

  /**
   * No description
   * @tags lookUpNormalization
   * @name LookUpNormalizationControllerRemove
   * @summary Delete a lookUpNormalization
   * @request DELETE:/api/v1/look-up-normalization/{id}
   * @secure
   */
  export namespace LookUpNormalizationControllerRemove {
    export type RequestParams = {
      /** LookUpNormalizationId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags pickList
   * @name PickListControllerCreate
   * @summary Create a new pickList
   * @request POST:/api/v1/pick-list
   * @secure
   */
  export namespace PickListControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePickListDto;
    export type RequestHeaders = {};
    export type ResponseBody = PickList;
  }

  /**
   * No description
   * @tags pickList
   * @name PickListControllerFindAll
   * @summary Get all pickLists with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pick-list
   * @secure
   */
  export namespace PickListControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PickListControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PickList[];
    };
  }

  /**
   * No description
   * @tags pickList
   * @name PickListControllerFindOne
   * @summary Get a pickList by id
   * @request GET:/api/v1/pick-list/{id}
   * @secure
   */
  export namespace PickListControllerFindOne {
    export type RequestParams = {
      /** PickListId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PickList;
  }

  /**
   * No description
   * @tags pickList
   * @name PickListControllerUpdate
   * @summary Update a pickList
   * @request PUT:/api/v1/pick-list/{id}
   * @secure
   */
  export namespace PickListControllerUpdate {
    export type RequestParams = {
      /** PickListId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePickListDto;
    export type RequestHeaders = {};
    export type ResponseBody = PickList;
  }

  /**
   * No description
   * @tags pickList
   * @name PickListControllerRemove
   * @summary Delete a pickList
   * @request DELETE:/api/v1/pick-list/{id}
   * @secure
   */
  export namespace PickListControllerRemove {
    export type RequestParams = {
      /** PickListId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags pickListUser
   * @name PickListUserControllerCreate
   * @summary Create a new pickListUser
   * @request POST:/api/v1/pick-list-user
   * @secure
   */
  export namespace PickListUserControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePickListUserDto;
    export type RequestHeaders = {};
    export type ResponseBody = PickListUser;
  }

  /**
   * No description
   * @tags pickListUser
   * @name PickListUserControllerFindAll
   * @summary Get all pickListUsers with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pick-list-user
   * @secure
   */
  export namespace PickListUserControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PickListUserControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PickListUser[];
    };
  }

  /**
   * No description
   * @tags pickListUser
   * @name PickListUserControllerFindOne
   * @summary Get a pickListUser by id
   * @request GET:/api/v1/pick-list-user/{id}
   * @secure
   */
  export namespace PickListUserControllerFindOne {
    export type RequestParams = {
      /** PickListUserId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PickListUser;
  }

  /**
   * No description
   * @tags pickListUser
   * @name PickListUserControllerUpdate
   * @summary Update a pickListUser
   * @request PUT:/api/v1/pick-list-user/{id}
   * @secure
   */
  export namespace PickListUserControllerUpdate {
    export type RequestParams = {
      /** PickListUserId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePickListUserDto;
    export type RequestHeaders = {};
    export type ResponseBody = PickListUser;
  }

  /**
   * No description
   * @tags pickListUser
   * @name PickListUserControllerRemove
   * @summary Delete a pickListUser
   * @request DELETE:/api/v1/pick-list-user/{id}
   * @secure
   */
  export namespace PickListUserControllerRemove {
    export type RequestParams = {
      /** PickListUserId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags pickListValue
   * @name PickListValueControllerCreate
   * @summary Create a new pickListValue
   * @request POST:/api/v1/pick-list-value
   * @secure
   */
  export namespace PickListValueControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePickListValueDto;
    export type RequestHeaders = {};
    export type ResponseBody = PickListValue;
  }

  /**
   * No description
   * @tags pickListValue
   * @name PickListValueControllerFindAll
   * @summary Get all pickListValues with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/pick-list-value
   * @secure
   */
  export namespace PickListValueControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: PickListValueControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: PickListValue[];
    };
  }

  /**
   * No description
   * @tags pickListValue
   * @name PickListValueControllerFindOne
   * @summary Get a pickListValue by id
   * @request GET:/api/v1/pick-list-value/{id}
   * @secure
   */
  export namespace PickListValueControllerFindOne {
    export type RequestParams = {
      /** PickListValueId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PickListValue;
  }

  /**
   * No description
   * @tags pickListValue
   * @name PickListValueControllerUpdate
   * @summary Update a pickListValue
   * @request PUT:/api/v1/pick-list-value/{id}
   * @secure
   */
  export namespace PickListValueControllerUpdate {
    export type RequestParams = {
      /** PickListValueId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePickListValueDto;
    export type RequestHeaders = {};
    export type ResponseBody = PickListValue;
  }

  /**
   * No description
   * @tags pickListValue
   * @name PickListValueControllerRemove
   * @summary Delete a pickListValue
   * @request DELETE:/api/v1/pick-list-value/{id}
   * @secure
   */
  export namespace PickListValueControllerRemove {
    export type RequestParams = {
      /** PickListValueId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags template
   * @name TemplateControllerCreate
   * @summary Create a new template
   * @request POST:/api/v1/template
   * @secure
   */
  export namespace TemplateControllerCreate {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateTemplateDto;
    export type RequestHeaders = {};
    export type ResponseBody = Template;
  }

  /**
   * No description
   * @tags template
   * @name TemplateControllerFindAll
   * @summary Get all templates with pagination, filtering, sorting, and searching
   * @request GET:/api/v1/template
   * @secure
   */
  export namespace TemplateControllerFindAll {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * @min 1
       * @default 1
       */
      page?: number;
      /**
       * @min 1
       * @max 1000000
       * @default 10
       */
      take?: number;
      order?: TemplateControllerFindAllParamsOrderEnum;
      search?: string;
      /** JSON string of filters */
      filters?: string;
      /** JSON string of sorts */
      sorts?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PageDto & {
      data?: Template[];
    };
  }

  /**
   * No description
   * @tags template
   * @name TemplateControllerFindOne
   * @summary Get a template by id
   * @request GET:/api/v1/template/{id}
   * @secure
   */
  export namespace TemplateControllerFindOne {
    export type RequestParams = {
      /** TemplateId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Template;
  }

  /**
   * No description
   * @tags template
   * @name TemplateControllerUpdate
   * @summary Update a template
   * @request PUT:/api/v1/template/{id}
   * @secure
   */
  export namespace TemplateControllerUpdate {
    export type RequestParams = {
      /** TemplateId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateTemplateDto;
    export type RequestHeaders = {};
    export type ResponseBody = Template;
  }

  /**
   * No description
   * @tags template
   * @name TemplateControllerRemove
   * @summary Delete a template
   * @request DELETE:/api/v1/template/{id}
   * @secure
   */
  export namespace TemplateControllerRemove {
    export type RequestParams = {
      /** TemplateId (UUID) */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }
}
