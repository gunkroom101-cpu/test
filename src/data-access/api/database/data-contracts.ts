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

export interface CreateUserDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  UserNm?: string;
  Comments?: string;
  DisplayNm?: string;
  Email?: string;
  FailedLoginAttempts?: number;
  IsLockedInd?: boolean;
  /** @format date-time */
  LastLoginDt?: string;
  /** @format date-time */
  LastPasswordChangeDt?: string;
  /** @format date-time */
  LockedUntilDt?: string;
  MustChangePasswordInd?: boolean;
  PasswordHash?: string;
  UserId?: string;
  UserStatus?: string;
}

export interface HoleStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  HoleStatusId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  holes: Hole[];
}

export interface AssayClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AssayClassificationId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  assays: Assay[];
}

export interface AssayBatchStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AssayBatchStatusId: string;
  Description?: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  assayBatchs: AssayBatch[];
}

export interface AssayElementGroup {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ElementGroup: string;
  ActiveInd: boolean;
  AssayElementGroupId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  assayElements: AssayElement[];
}

export interface UnitType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  UnitTypeId: string;
  unitss: Units[];
}

export interface QcReferenceValueType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  Description?: string;
  IsDefaultInd: boolean;
  QCReferenceValueTypeId: string;
  SortOrder: number;
  qcReferenceValues: QcReferenceValue[];
}

export interface QcReferenceValue {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Element: string;
  GenericMethod: string;
  StandardId: string;
  ExpectedOutlier?: number;
  ExpectedStDev?: number;
  ExpectedValue?: number;
  Preferred: number;
  QCReferenceValueId: string;
  Units: string;
  ValueType: string;
  units: Units;
  valueType: QcReferenceValueType;
}

export interface AssayMethodGeneric {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  GenericMethod: string;
  ActiveInd: boolean;
  AssayMethodGenericId: string;
  DataSource?: string;
  Description?: string;
  assayLabMethods: AssayLabMethod[];
  qcReferenceValues: QcReferenceValue[];
}

export interface XrfBagType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  XRFBagTypeId: string;
  xrfHeaders: XrfHeader[];
}

export interface SampleDispatch {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleDispatchId: string;
  ActiveInd: boolean;
  CollarId: string;
  DepthFrom: number;
  DepthTo: number;
  DispatchSequence: number;
  DispatchStatus: string;
  ElementsOrMethodCodes?: string;
  LabDispatchId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  RushInd: boolean;
  SampleId: string;
  SampleNm: string;
  SampleType?: string;
  SampleWeight?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  labDispatch: LabDispatch;
}

export interface LabDispatch {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  LabDispatchId: string;
  ActiveInd: boolean;
  AuthorizedByName: string;
  AuthorizedBySignature?: string;
  CertificateEmail?: string;
  CertificateFax?: string;
  CertificateInd: boolean;
  ClientCode?: string;
  CollarId: string;
  CopyToAddressLine1?: string;
  CopyToAddressLine2?: string;
  CopyToName?: string;
  CourierName?: string;
  /** @format date-time */
  DateReceived?: string;
  /** @format date-time */
  DispatchedDt: string;
  DispatchNumber: string;
  DispatchStatus: string;
  ElementsOrMethods?: string;
  EmailAddress?: string;
  EmailNotificationInd: boolean;
  FaxNumber?: string;
  HoleNm: string;
  InvoiceToAddressLine1?: string;
  InvoiceToAddressLine2?: string;
  InvoiceToName?: string;
  LabCode: string;
  LabReceivedBy?: string;
  /** @format date-time */
  LabReceivedDt?: string;
  OrderNo?: string;
  Organization: string;
  Priority?: string;
  Project?: string;
  PulpDiscardAfter90Days: boolean;
  PulpPaidStorageAfter90Days: boolean;
  PulpReturnAfter90Days: boolean;
  PulpReturnInd: boolean;
  QuoteNo?: string;
  RejectDiscardAfter90Days: boolean;
  RejectPaidStorageAfter90Days: boolean;
  RejectReturnAfter90Days: boolean;
  RejectReturnInd: boolean;
  ReportIncludeInd: boolean;
  ReturnAddressLine1?: string;
  ReturnAddressLine2?: string;
  ReturnAddressLine3?: string;
  RowStatus: number;
  SampleTypeDrillCore: boolean;
  SampleTypeOther?: string;
  SampleTypePercussion: boolean;
  SampleTypeRock: boolean;
  SampleTypeSediment: boolean;
  SampleTypeSoil: boolean;
  SpecialInstructions?: string;
  SubmittedBy: string;
  SupersededById?: string;
  TotalSampleCount: number;
  TotalWeight?: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  WaybillNo?: string;
  WebNotificationInd: boolean;
  WorkorderNo?: string;
  collar: Collar;
  sampleDispatchs: SampleDispatch[];
  sampleRegisters: SampleRegister[];
}

export interface DrillPatternCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DrillPatternCodeId: string;
  ExampleFormat: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TypicalPatternType?: string;
  TypicalSpacing_m?: number;
  drillPatterns: DrillPattern[];
}

export interface DrillPatternType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DrillPatternTypeId: string;
  GeometryType?: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  drillPatterns: DrillPattern[];
}

export interface CompanyType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CompanyTypeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  companys: Company[];
}

export interface MachineryClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MachineryClassificationId: string;
  SortOrder: number;
  machinerys: Machinery[];
}

export interface PersonType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  PersonTypeId: string;
  SortOrder: number;
  persons: Person[];
}

export interface CoreDiameter {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CoreDiameterId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  coreRecoveryRunLogs: CoreRecoveryRunLog[];
}

export interface CoreRecoveryRun {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CoreRecoveryRunId: string;
  ActiveInd: boolean;
  CollarId: string;
  CoreRecoveryRunNm?: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  coreRecoveryRunLogs: CoreRecoveryRunLog[];
}

export interface FractureCountAlignment {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  FractureCountAlignmentId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  fractureCountLogs: FractureCountLog[];
}

export interface FractureCountEmboitement {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  FractureCountEmboitementId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  fractureCountLogs: FractureCountLog[];
}

export interface FractureCount {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  FractureCountId: string;
  ActiveInd: boolean;
  CollarId: string;
  FractureCountNm?: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  fractureCountLogs: FractureCountLog[];
}

export interface FractureCountLineQuality {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  FractureCountLineQualityId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  fractureCountLogs: FractureCountLog[];
}

export interface OrientationType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  OrientationTypeId: string;
  SortOrder: number;
  fractureCountLogs: FractureCountLog[];
}

export interface FractureCountLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  FractureCountLogId: string;
  ActiveInd: boolean;
  Alignment: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  Emboitement: string;
  FractureCount?: number;
  FractureCountId: string;
  IntervalLength?: number;
  JsonData?: string;
  LineQuality: string;
  LoggedBy: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId: string;
  Method?: string;
  Organization: string;
  OrientationQuality: string;
  OrientationType: string;
  Priority: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  alignment: FractureCountAlignment;
  emboitement: FractureCountEmboitement;
  fractureCount: FractureCount;
  lineQuality: FractureCountLineQuality;
  loggedBy: Person;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  orientationQuality: OrientationQuality;
  orientationType: OrientationType;
  rowStatus: RowStatus;
}

export interface RockQualityDesignation {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  RockQualityDesignationId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RockQualityDesignationNm?: string;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  rockQualityDesignationLogs: RockQualityDesignationLog[];
}

export interface RockQualityDesignationLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  RockQualityDesignationLogId: string;
  ActiveInd: boolean;
  Comments?: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  IntervalLength?: number;
  JsonData?: string;
  LoggedBy: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId: string;
  LongestPieceLengthUnitCode: string;
  Organization: string;
  OrientationQuality: string;
  Priority: number;
  Relog: boolean;
  ReportIncludeInd: boolean;
  RockQualityDesignationId: string;
  RowStatus: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  StructureCount: number;
  SumSolidCore?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  loggedBy: Person;
  loggingEvent: LoggingEvent;
  longestPieceLengthUnit: Units;
  organization: LoggingEvent;
  orientationQuality: OrientationQuality;
  rockQualityDesignation: RockQualityDesignation;
  rowStatus: RowStatus;
}

export interface CoreQuality {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CoreQualityId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface StructFillTexture {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  Ja_Rating: number;
  JaRatingMed?: number;
  JaRatingThick?: number;
  JaRatingThin?: number;
  SortOrder: number;
  StructFillTextureId: string;
  rockMechanicLogs: RockMechanicLog[];
}

export interface StructFillThickness {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructFillThicknessId: string;
  rockMechanicLogs: RockMechanicLog[];
}

export interface StructFillType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructFillTypeId: string;
  rockMechanicLogs: RockMechanicLog[];
  structurePtLogs: StructurePtLog[];
}

export interface MinCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  IsSulphide: boolean;
  MinCodeId: string;
  SortOrder: number;
  ptGeologyLogsViaMin: PtGeologyLog[];
  ptGeologyLogsViaSulph: PtGeologyLog[];
  rockMechanicLogsViaFillMin1: RockMechanicLog[];
  rockMechanicLogsViaFillMin2: RockMechanicLog[];
  structurePtLogsViaJointFiLatitudeLongitudeMin: StructurePtLog[];
  structurePtLogsViaMin1Cd: StructurePtLog[];
  structurePtLogsViaMin2Cd: StructurePtLog[];
}

export interface GroundWaterIndication {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GroundWaterIndicationId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotHardness {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotHardnessId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface IntactRockStrength {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IntactRockStrengthId: string;
  IRSValue: number;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotJn {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotJnId: string;
  IsDefaultInd: boolean;
  Jn_Rating: number;
  SortOrder: number;
  rockMechanicLogsViaJn: RockMechanicLog[];
  rockMechanicLogsViaQJn: RockMechanicLog[];
}

export interface GeotJr {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  GeotJrId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogsViaJr: RockMechanicLog[];
  rockMechanicLogsViaQJr: RockMechanicLog[];
}

export interface GeotJw {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotJwId: string;
  IsDefaultInd: boolean;
  Jw_Rating: number;
  SortOrder: number;
  rockMechanicLogsViaJw: RockMechanicLog[];
  rockMechanicLogsViaQJw: RockMechanicLog[];
}

export interface CodingSystem {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CodingSystemId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  lithologys: Lithology[];
}

export interface ParentCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ParentCodeId: string;
  SortOrder: number;
  lithologys: Lithology[];
}

export interface MapSurface {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MapSurfaceId: string;
  SortOrder: number;
  ptMappingLogs: PtMappingLog[];
}

export interface LoggingEventType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  LoggingEventTypeId: string;
  SortOrder: number;
  loggingEvents: LoggingEvent[];
  ptLoggingEvents: PtLoggingEvent[];
}

export interface MapSheet {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MapSheetId: string;
  SortOrder: number;
  sites: Site[];
}

export interface ProgramCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  DefaultProgramType: string;
  Description: string;
  ExampleFormat: string;
  IsDefaultInd: boolean;
  ProgramCodeId: string;
  SortOrder: number;
  defaultProgramType: ProgramType;
  drillPrograms: DrillProgram[];
}

export interface ProgramType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Category: string;
  Description: string;
  IsDefaultInd: boolean;
  ProgramTypeId: string;
  SortOrder: number;
  drillPrograms: DrillProgram[];
  programCodes: ProgramCode[];
  sites: Site[];
}

export interface PtSiteType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  PTSiteTypeId: string;
  SortOrder: number;
  sites: Site[];
}

export interface SynchStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  SynchStatusId: string;
  sites: Site[];
}

export interface ReportingClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ReportingClassificationId: string;
  SortOrder: number;
  reportingTypes: ReportingType[];
}

export interface Department {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  DepartmentId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  reportingTypes: ReportingType[];
}

export interface ReportingType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Classification: string;
  CodeGroup: string;
  Description: string;
  IsDefaultInd: boolean;
  IsGrade: boolean;
  ReportingTypeId: string;
  SortOrder: number;
  UnitCode: string;
  classification: ReportingClassification;
  codeGroup: Department;
  unit: Units;
  costCodeReportTypes: CostCodeReportType[];
}

export interface CostCodeReportType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CostCd: string;
  ReportingType: string;
  ActiveInd: boolean;
  CostCodeReportTypeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  costCd: CostCodes;
  reportingType: ReportingType;
}

export interface CostCodes {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CostCodesId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  costCodeReportTypes: CostCodeReportType[];
  tenements: Tenement[];
}

export interface LeaseStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  LeaseStatusId: string;
  SortOrder: number;
  tenementsViaLeaseStatus: Tenement[];
  tenementsViaRegStatus: Tenement[];
}

export interface SubTarget {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SubTarget: string;
  ActiveInd: boolean;
  Description?: string;
  SortOrder?: number;
  SubTargetId: string;
  Target: string;
  target: Target;
  collars: Collar[];
  drillPlans: DrillPlan[];
}

export interface Target {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Target: string;
  ActiveInd: boolean;
  CentroidEasting?: number;
  CentroidNorthing?: number;
  Description?: string;
  Organization: string;
  Priority?: number;
  Project?: string;
  Radius_m?: number;
  SortOrder?: number;
  TargetCode?: string;
  TargetId: string;
  TargetType?: string;
  Tenement: string;
  organization: Organization;
  tenement: Tenement;
  collars: Collar[];
  drillPatterns: DrillPattern[];
  drillPlans: DrillPlan[];
  subTargets: SubTarget[];
}

export interface Tenement {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Tenement: string;
  ActiveInd: boolean;
  AnnExpRent: number;
  CostCd: string;
  DataSource?: string;
  /** @format date-time */
  EndDt?: string;
  /** @format date-time */
  GrantDt?: string;
  Holder: string;
  LeaseStatus: string;
  Organization: string;
  /** @format date-time */
  RegDt?: string;
  RegStatus: string;
  /** @format date-time */
  StartDt?: string;
  TenementId: string;
  costCd: CostCodes;
  holder: Company;
  leaseStatus: LeaseStatus;
  regStatus: LeaseStatus;
  collars: Collar[];
  drillPlans: DrillPlan[];
  drillPrograms: DrillProgram[];
  sites: Site[];
  targets: Target[];
}

export interface Terrain {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TerrainId: string;
  sites: Site[];
}

export interface Vegetation {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  VegetationId: string;
  sites: Site[];
}

export interface QcGroup {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  Description: string;
  IsDefaultInd: boolean;
  QCGroupId: string;
  SortOrder: number;
  qcClassifications: QcClassification[];
}

export interface Contamination {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ContaminationId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  samples: Sample[];
}

export interface SampleClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  Priority: number;
  SampleClassificationId: string;
  SortOrder: number;
  samples: Sample[];
  xrfSamples: XrfSample[];
}

export interface SampleCondition {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SampleConditionId: string;
  SortOrder: number;
  samples: Sample[];
  xrfSamples: XrfSample[];
}

export interface HoleDiameter {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  Diametercm?: number;
  DiameterIn?: number;
  HoleDiameterId: string;
  Ideallm?: number;
  IsDefaultInd: boolean;
  RodLengthm?: number;
  SortOrder: number;
  magSusLogs: MagSusLog[];
}

export interface InstrumentType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  InstrumentTypeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  instruments: Instrument[];
}

export interface MagSusFactor {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MagSusFactorId: string;
  MultiplicationFactor: number;
  SortOrder: number;
  magSusLogs: MagSusLog[];
  ptMagSusLogs: PtMagSusLog[];
}

export interface PtMagSusLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  PtMagSusLogId: string;
  ActiveInd: boolean;
  Ave_Reading_SI?: number;
  DataSource?: string;
  Instrument: string;
  InstrumentFactorCode: string;
  MagSus_SI?: number;
  PtLoggingEventId: string;
  ReadBy: string;
  /** @format date-time */
  ReadDt?: string;
  Reading1_SI?: number;
  Reading2_SI?: number;
  Reading3_SI?: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleType: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  instrument: Instrument;
  instrumentFactor: MagSusFactor;
  organization: Organization;
  ptLoggingEvent: PtLoggingEvent;
  readBy: Person;
  sampleType: SampleType;
}

export interface SurveyMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  HorizontalAccuracy_mm?: number;
  IsDefaultInd: boolean;
  Priority: number;
  RLPriority?: number;
  SortOrder: number;
  SurveyMethodId: string;
  Type?: string;
  VerticalAccuracy_mm?: number;
  collarCoordinateSurveyLogs: CollarCoordinateSurveyLog[];
  siteCoordinates: SiteCoordinate[];
}

export interface SiteCoordinate {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  SiteCoordinateId: string;
  ActiveInd: boolean;
  Comments?: string;
  DataSource?: string;
  East?: number;
  Grid: string;
  Instrument: string;
  IsDeleted?: boolean;
  North?: number;
  Priority: number;
  PriorityStatus: string;
  ReportIncludeInd: boolean;
  RL?: number;
  RowStatus: number;
  SiteId: string;
  SupersededById?: string;
  SurveyBy: string;
  SurveyCompany: string;
  /** @format date-time */
  SurveyDt?: string;
  SurveyMethod: string;
  Validated?: boolean;
  ValidationErrors?: string;
  ValidationStatus: number;
  gr: Grid;
  instrument: Instrument;
  organization: Organization;
  site: Site;
  surveyBy: Person;
  surveyCompany: Company;
  surveyMethod: SurveyMethod;
}

export interface DownHoleSurveyMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DownHoleSurveyMethodId: string;
  IsDefaultInd: boolean;
  Priority: number;
  SortOrder: number;
  surveyLogs: SurveyLog[];
}

export interface Survey {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SurveyId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  SurveyNm?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: Collar;
  rowStatus: RowStatus;
  surveyLogs: SurveyLog[];
}

export interface SurveyReliability {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  SurveyReliabilityId: string;
  surveyLogs: SurveyLog[];
}

export interface SurveyLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SurveyLogId: string;
  ActiveInd: boolean;
  AzimuthDeviation?: number;
  AzimuthMagnetic?: number;
  AzimuthMagneticReversed?: number;
  AzimuthUTM?: number;
  AzimuthUTMField?: number;
  Comments?: string;
  DataSource?: string;
  Depth: number;
  Deviation?: string;
  Dip?: number;
  DipDeviation?: number;
  DownHoleSurveyMethod: string;
  Grid: string;
  LoggingEventId: string;
  MagneticFieldStrength?: number;
  MagneticInclination?: number;
  MagneticStatus?: string;
  Organization: string;
  RowStatus: number;
  SupersededById?: string;
  SurveyCompany: string;
  /** @format date-time */
  SurveyedOnDt?: string;
  SurveyId: string;
  SurveyInstrument: string;
  SurveyOperator: string;
  SurveyReliability: string;
  Validation?: boolean;
  downHoleSurveyMethod: DownHoleSurveyMethod;
  gr: Grid;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  surveyCompany: Company;
  survey: Survey;
  surveyInstrument: Instrument;
  surveyOperator: Person;
  surveyReliability: SurveyReliability;
}

export interface Instrument {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  InstrumentId: string;
  InstrumentType: string;
  IsDefaultInd: boolean;
  Priority: number;
  SortOrder: number;
  instrumentType: InstrumentType;
  collarCoordinateSurveyLogs: CollarCoordinateSurveyLog[];
  magSusLogs: MagSusLog[];
  ptMagSusLogs: PtMagSusLog[];
  siteCoordinates: SiteCoordinate[];
  surveyLogs: SurveyLog[];
}

export interface MagSus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  MagSusId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  MagSusNm?: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  magSusLogs: MagSusLog[];
}

export interface MagSusLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  MagSusLogId: string;
  Organization: string;
  ActiveInd: boolean;
  Ave_Reading_SI?: number;
  CalibreCheck?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  Duplicate_Reading?: number;
  HoleDiameter: string;
  Instrument: string;
  InstrumentFactorCode: string;
  IntervalLength?: number;
  LoggingEventId: string;
  MagSus_SI?: number;
  MagSusId: string;
  Priority?: number;
  ReadBy: string;
  /** @format date-time */
  ReadDt?: string;
  Reading1_SI?: number;
  Reading2_SI?: number;
  Reading3_SI?: number;
  Reading4_SI?: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleType: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  holeDiameter: HoleDiameter;
  instrument: Instrument;
  instrumentFactor: MagSusFactor;
  loggingEvent: LoggingEvent;
  magSus: MagSus;
  organization: LoggingEvent;
  readBy: Person;
  rowStatus: RowStatus;
  sampleType: SampleType;
}

export interface SgDryMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SGDryMethodId: string;
  SortOrder: number;
  specificGravityPtLogs: SpecificGravityPtLog[];
}

export interface SgMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SGMethodId: string;
  SortOrder: number;
  specificGravityPtLogs: SpecificGravityPtLog[];
}

export interface SpecificGravityPt {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SpecificGravityPtId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SpecificGravityPtNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  specificGravityPtLogs: SpecificGravityPtLog[];
}

export interface Weathering {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  WeatheringId: string;
  ptGeologyLogs: PtGeologyLog[];
  rockMechanicLogsViaWeatheringStrong: RockMechanicLog[];
  rockMechanicLogsViaWeatheringWeak: RockMechanicLog[];
  specificGravityPtLogs: SpecificGravityPtLog[];
}

export interface SpecificGravityPtLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SpecificGravityPtLogId: string;
  ActiveInd: boolean;
  Comments?: string;
  DataSource?: string;
  Depth: number;
  Diameter?: number;
  DiameterUnitCode: string;
  Dried: string;
  Length?: number;
  LengthUnitCode: string;
  Lithology: string;
  LoggingEventId: string;
  MeasuredBy: string;
  /** @format date-time */
  MeasuredDt?: string;
  Organization: string;
  Priority: number;
  Reading?: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleType: string;
  SGMethod: string;
  SpecificGravityPtId: string;
  SupersededById?: string;
  UnitCode: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  Weather: string;
  WeightDry?: number;
  WeightUnitCode: string;
  WeightWet?: number;
  diameterUnit: Units;
  dried: SgDryMethod;
  lengthUnit: Units;
  lithology: Lithology;
  loggingEvent: LoggingEvent;
  measuredBy: Person;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  sampleType: SampleType;
  sgMethod: SgMethod;
  specificGravityPt: SpecificGravityPt;
  unit: Units;
  weather: Weathering;
  weightUnit: Units;
}

export interface AuditLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  AuditLogId: string;
  Action: string;
  ActionBy: string;
  /** @format date-time */
  ActionOnDt: string;
  ActiveInd: boolean;
  EntityId: string;
  EntityTypeId: number;
  JsonData?: string;
  Organization: string;
  entityType: EntityType;
}

export interface Comment {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CommentId: string;
  ActiveInd: boolean;
  Comment: string;
  EntityId: string;
  EntityTypeId: number;
  entityType: EntityType;
}

export interface QcReferenceType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  Description?: string;
  IsDefaultInd: boolean;
  QCReferenceTypeId: string;
  SortOrder: number;
  qcReferences: QcReference[];
}

export interface QcInsertionRule {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  QCInsertionRuleId: string;
  BlankFrequency?: number;
  Code: string;
  Description: string;
  ETAL4Frequency?: number;
  FDupFrequency?: number;
  IsDefaultInd: boolean;
  Laboratory: string;
  Organization: string;
  PrepDupFrequency?: number;
  RackSize?: number;
  SampleIdPrefix?: string;
  SampleIntervalSize: number;
  SortOrder: number;
  StandardFrequency?: number;
  laboratory: AssayLab;
  qcInsertionRuleStandardSequences: QcInsertionRuleStandardSequence[];
}

export interface QcInsertionRuleStandardSequence {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  QCInsertionRuleStandardSequenceId: string;
  IsDefaultInd: boolean;
  IsRepeatStart: boolean;
  QCInsertionRuleId: string;
  SortOrder: number;
  StandardId: string;
  qcInsertionRule: QcInsertionRule;
  standard: QcReference;
}

export interface StandardSampleQc {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  AssayDispatchGroup: string;
  CollarId: string;
  Comments?: string;
  DataSource?: string;
  HistoricSampleId: string;
  LoggedBy: string;
  Organization: string;
  OriginalSampleId: string;
  QCClassification: string;
  QuartzFlush: boolean;
  ReportIncludeInd: boolean;
  RowStatus: number;
  /** @format date-time */
  SampledDt?: string;
  StandardId: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  assayDispatchGroup: AssayDispatchGroup;
  historicSample: SampleRegister;
  loggedBy: Person;
  organization: SampleRegister;
  originalSample: SampleRegister;
  qcClassification: QcClassification;
  rowStatus: RowStatus;
  sample: SampleRegister;
  standard: QcReference;
}

export interface QcReference {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  StandardId: string;
  DataSource?: string;
  /** @format date-time */
  Date_Received?: string;
  IsDefaultInd: boolean;
  QCReferenceId: string;
  SortOrder: number;
  StandardType: string;
  Supplier?: string;
  standardType: QcReferenceType;
  qcInsertionRuleStandardSequences: QcInsertionRuleStandardSequence[];
  standardSamples: StandardSample[];
  standardSampleQcs: StandardSampleQc[];
  xrfStandardSamples: XrfStandardSample[];
}

export interface XrfStandardSample {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  Comments?: string;
  DataSource?: string;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId: number;
  HasDuplicate: boolean;
  JsonData?: string;
  LoggedBy?: string;
  Organization: string;
  Priority?: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  /** @format date-time */
  SampledDt?: string;
  SampleType: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  StandardId: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  entityType: EntityType;
  organization: Organization;
  sampleType: SampleType;
  standard: QcReference;
}

export interface EntityType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: number;
  ActiveInd: boolean;
  Description: string;
  EntityTypeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  auditLogs: AuditLog[];
  comments: Comment[];
  standardSamples: StandardSample[];
  xrfStandardSamples: XrfStandardSample[];
}

export interface StandardSample {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  AssayDispatchGroup: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId: number;
  HasDuplicate: boolean;
  JsonData?: string;
  LoggedBy?: string;
  Organization: string;
  Priority?: number;
  QuartzFlush: boolean;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleType: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  StandardId: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  assayDispatchGroup: AssayDispatchGroup;
  entityType: EntityType;
  organization: Organization;
  sampleType: SampleType;
  standard: QcReference;
}

export interface XrfSampleQc {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  CollarId: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  IntervalLength?: number;
  LoggedBy: string;
  Organization: string;
  OriginalSampleId: string;
  Priority?: number;
  QCClassification: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampledBy: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod: string;
  SampleType: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  loggedBy: Person;
  organization: Organization;
  originalSample: SampleRegister;
  qcClassification: QcClassification;
  rowStatus: RowStatus;
  sampledBy: Person;
  sample: SampleRegister;
  sampleMethod: SampleMethod;
  sampleType: SampleType;
}

export interface SampleType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  BULK: boolean;
  Description: string;
  DH: boolean;
  FS: boolean;
  IsDefaultInd: boolean;
  LS: boolean;
  PET: boolean;
  PRO: boolean;
  PT: boolean;
  SampleTypeId: string;
  SortOrder: number;
  XRF: boolean;
  drillMethodLogs: DrillMethodLog[];
  magSusLogs: MagSusLog[];
  ptMagSusLogs: PtMagSusLog[];
  ptSamples: PtSample[];
  ptSampleQcs: PtSampleQc[];
  samples: Sample[];
  sampleQcs: SampleQc[];
  specificGravityPtLogs: SpecificGravityPtLog[];
  standardSamples: StandardSample[];
  xrfSamples: XrfSample[];
  xrfSampleQcs: XrfSampleQc[];
  xrfStandardSamples: XrfStandardSample[];
}

export interface XrfSample {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  CollarId: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  Grid: string;
  HasDuplicate: boolean;
  IntervalLength?: number;
  JsonData?: string;
  LoggedBy: string;
  Organization: string;
  Priority?: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleClassification: string;
  SampleCondition: string;
  SampledBy: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod: string;
  SampleRecovery_Pct?: number;
  SampleType: string;
  SampleWeight?: number;
  SampleWeightUnitCode: string;
  Superseded: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  gr: CoordinateType;
  loggedBy: Person;
  organization: Collar;
  rowStatus: RowStatus;
  sampleClassification: SampleClassification;
  sampleCondition: SampleCondition;
  sampledBy: Person;
  sample: SampleRegister;
  sampleMethod: SampleMethod;
  sampleType: SampleType;
  sampleWeightUnit: Units;
}

export interface CoordinateType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CoordinateTypeId: string;
  DatumCode?: string;
  Description: string;
  IsDefaultInd: boolean;
  ProjectionCode?: string;
  SortOrder: number;
  samples: Sample[];
  xrfSamples: XrfSample[];
}

export interface Shift {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ShiftId: string;
  SortOrder: number;
  samples: Sample[];
}

export interface SubjRec {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  SubjRecId: string;
  samples: Sample[];
}

export interface Sample {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  AssayDispatchGroup: string;
  CollarId: string;
  Comments?: string;
  Contamination: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  DryFieldSampleWeight?: number;
  DupSpWeight?: string;
  FieldSampleWeight?: number;
  Grid: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  LabSpWeight?: number;
  LoggedBy?: string;
  LogSpWeight?: number;
  Organization: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd: boolean;
  RodNo?: number;
  RowStatus: number;
  Sample_Recovery_pct?: number;
  SampleAreaUnitCode: string;
  SampleClassification: string;
  SampleCondition: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod: string;
  SampleType: string;
  SampleWeight?: number;
  SampleWeightUnitCode: string;
  Shift: string;
  SubjectiveRecovery: string;
  Superseded?: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  WitSpWeight?: number;
  assayDispatchGroup: AssayDispatchGroup;
  collar: Collar;
  contamination: Contamination;
  gr: CoordinateType;
  organization: Collar;
  rowStatus: RowStatus;
  sampleAreaUnit: Units;
  sampleClassification: SampleClassification;
  sampleCondition: SampleCondition;
  sample2: SampleRegister;
  sampleMethod: SampleMethod;
  sampleType: SampleType;
  sampleWeightUnit: Units;
  shift: Shift;
  subjectiveRecovery: SubjRec;
}

export interface SampleMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SampleMethodId: string;
  SortOrder: number;
  samples: Sample[];
  sampleQcs: SampleQc[];
  xrfSamples: XrfSample[];
  xrfSampleQcs: XrfSampleQc[];
}

export interface SampleQc {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  AssayDispatchGroup: string;
  CollarId: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  HistoricSampleId: string;
  Intervallength?: number;
  JsonData?: string;
  LoggedBy?: string;
  Organization: string;
  OriginalSampleId: string;
  Priority?: number;
  QCClassification: string;
  QuartzFlush: boolean;
  ReportIncludeInd: boolean;
  RodNo?: number;
  RowStatus: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod: string;
  SampleType: string;
  SampleWeight?: number;
  SampleWeightUnitCode: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  assayDispatchGroup: AssayDispatchGroup;
  collar: Collar;
  historicSample: SampleRegister;
  organization: Collar;
  originalSample: SampleRegister;
  qcClassification: QcClassification;
  rowStatus: RowStatus;
  sample: SampleRegister;
  sampleMethod: SampleMethod;
  sampleType: SampleType;
  sampleWeightUnit: Units;
}

export interface QcClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  Description: string;
  FullDescription?: string;
  GridColumn: number;
  IsDefaultInd: boolean;
  OrderNo?: number;
  ParentQCClassification?: string;
  Position?: string;
  QCClassificationId: string;
  QCGroup: string;
  QCStage: string;
  QCStageNo: number;
  SortOrder: number;
  qcGroup: QcGroup;
  ptSampleQcs: PtSampleQc[];
  sampleQcs: SampleQc[];
  standardSampleQcs: StandardSampleQc[];
  xrfSampleQcs: XrfSampleQc[];
}

export interface PtSampleQc {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  AssayDispatchGroup: string;
  DataSource?: string;
  LoggedBy: string;
  Organization: string;
  OriginalSampleId: string;
  Priority: number;
  QCClassification: string;
  QuartzFlush: boolean;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampledBy: string;
  /** @format date-time */
  SampledDt?: string;
  SampleType: string;
  SiteId: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  assayDispatchGroup: AssayDispatchGroup;
  loggedBy: Person;
  organization: Organization;
  originalSample: SampleRegister;
  qcClassification: QcClassification;
  rowStatus: RowStatus;
  sampledBy: Person;
  sample: SampleRegister;
  sampleType: SampleType;
  site: Site;
}

export interface AssayDispatchGroup {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AssayDispatchGroupId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  ptSamples: PtSample[];
  ptSampleQcs: PtSampleQc[];
  samples: Sample[];
  sampleQcs: SampleQc[];
  standardSamples: StandardSample[];
  standardSampleQcs: StandardSampleQc[];
}

export interface MeshSize {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MeshSizeId: string;
  SortOrder: number;
  ptSamples: PtSample[];
}

export interface SoilHorizon {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SoilHorizonId: string;
  SortOrder: number;
  ptSamples: PtSample[];
}

export interface PtSample {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SampleId: string;
  ActiveInd: boolean;
  AssayDispatchGroup: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  HasDuplicate: boolean;
  LoggedBy: string;
  MeshSize: string;
  Organization: string;
  OrpDepth?: number;
  OrpSTN?: string;
  Priority?: number;
  QuartzFlush: boolean;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampledBy: string;
  /** @format date-time */
  SampledDt?: string;
  SampleDescription?: string;
  SampleType: string;
  SampleWeight?: number;
  SampleWeightUnitCode: string;
  SiteId: string;
  SoilHorizon: string;
  Superseded: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  assayDispatchGroup: AssayDispatchGroup;
  loggedBy: Person;
  meshSize: MeshSize;
  organization: Organization;
  rowStatus: RowStatus;
  sampledBy: Person;
  sample: SampleRegister;
  sampleType: SampleType;
  sampleWeightUnit: Units;
  site: Site;
  soilHorizon: SoilHorizon;
}

export interface Site {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  SiteId: string;
  ActiveInd: boolean;
  Company: string;
  DataSource?: string;
  Geologist: string;
  LL_Latitude?: number;
  LL_Longitude?: number;
  LL_RL?: number;
  MapSheet: string;
  OriginalEast?: number;
  OriginalGrid?: string;
  OriginalNorth?: number;
  OriginalRL?: number;
  OriginalSurveyMethod?: string;
  POWId?: string;
  ProgramType: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SiteAreaUnitCode: string;
  SiteNm: string;
  SiteType: string;
  Slope_Dip?: number;
  SupersededById?: string;
  SynchStatus: string;
  Target?: string;
  Tenement: string;
  Terrain: string;
  Validated: boolean;
  ValidatedBy: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  Vegetation: string;
  company: Company;
  geologist: Person;
  mapSheet: MapSheet;
  organization: Organization;
  programType: ProgramType;
  siteAreaUnit: Units;
  siteType: PtSiteType;
  synchStatus: SynchStatus;
  tenement: Tenement;
  terrain: Terrain;
  validatedBy: Person;
  vegetation: Vegetation;
  ptLoggingEventsViaOrganization: PtLoggingEvent[];
  ptLoggingEventsViaSite: PtLoggingEvent[];
  ptSamples: PtSample[];
  ptSampleQcs: PtSampleQc[];
  siteCoordinates: SiteCoordinate[];
}

export interface PtLoggingEvent {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  PtLoggingEventId: string;
  ActiveInd: boolean;
  DataSource?: string;
  LoggedByGeologist?: string;
  /** @format date-time */
  LoggedOn: string;
  LoggingEventRef: string;
  LoggingEventType: string;
  LoggingReason?: string;
  PreviousLoggingEventId?: string;
  PriorityStatus: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SiteId: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  loggingEventType: LoggingEventType;
  organization: Site;
  site: Site;
  ptGeologyLogs: PtGeologyLog[];
  ptMagSusLogs: PtMagSusLog[];
  ptMappingLogs: PtMappingLog[];
}

export interface Shear {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ShearId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  ShearNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  shearLogs: ShearLog[];
}

export interface ShearAspect {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ShearAspectId: string;
  SortOrder: number;
  shearLogs: ShearLog[];
}

export interface ShearLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ShearLogId: string;
  ActiveInd: boolean;
  Comments?: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  IntervalLength?: number;
  LoggingEventId: string;
  Organization: string;
  Priority: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  ShearId: string;
  SupersededById?: string;
  SZ_Alpha?: number;
  SZ_Alt: string;
  SZ_Aspect: string;
  SZ_Dip?: number;
  SZ_Strike?: number;
  SZ_Struc: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  shear: Shear;
  szAlt: AltCode;
  szAspect: ShearAspect;
  szStruc: StructType;
}

export interface FaultId {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  FaultIdId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  structureLogs: StructureLog[];
}

export interface KinematicIndicator {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  KinematicIndicatorId: string;
  SortOrder: number;
  structureLogs: StructureLog[];
}

export interface StructLineationType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructLineationTypeId: string;
  structureLogs: StructureLog[];
}

export interface MovementSense {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MovementSenseId: string;
  SortOrder: number;
  structureLogs: StructureLog[];
  structurePtLogs: StructurePtLog[];
}

export interface StructPlaneType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructPlaneTypeId: string;
  structureLogs: StructureLog[];
}

export interface StructClass {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructClassId: string;
  structureLogs: StructureLog[];
}

export interface Structure {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  StructureId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  StructureNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  structureLogs: StructureLog[];
}

export interface YoungingIndicator {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  YoungingIndicatorId: string;
  structureLogs: StructureLog[];
}

export interface StructureLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ActiveInd: boolean;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  FaultId: string;
  IntervalLength?: number;
  KinematicIndicator: string;
  Lineation_Delta?: number;
  Lineation_Plunge?: number;
  Lineation_Trend?: number;
  LineationType: string;
  LoggingEventId: string;
  MovementSense: string;
  Organization: string;
  Plane_Azimuth?: number;
  Plane_Dip?: number;
  Plane_Intensity: string;
  PlaneType: string;
  Priority: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  StructureClass: string;
  StructureId: string;
  StructureLogId: string;
  StructureType: string;
  SupersededById?: string;
  Validated: boolean;
  ValidatedBy: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  YoungingIndicator: string;
  fault: FaultId;
  kinematicIndicator: KinematicIndicator;
  lineationType: StructLineationType;
  loggingEvent: LoggingEvent;
  movementSense: MovementSense;
  organization: LoggingEvent;
  planeIntensity: Intensity;
  planeType: StructPlaneType;
  rowStatus: RowStatus;
  structureClass: StructClass;
  structure: Structure;
  structureType: StructType;
  validatedBy: Person;
  youngingIndicator: YoungingIndicator;
}

export interface StructType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructTypeId: string;
  ptGeologyLogs: PtGeologyLog[];
  ptMappingLogs: PtMappingLog[];
  rockMechanicLogs: RockMechanicLog[];
  shearLogs: ShearLog[];
  structureLogs: StructureLog[];
  structurePtLogs: StructurePtLog[];
}

export interface PtMappingLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  PtMappingLogId: string;
  ActiveInd: boolean;
  DataSource?: string;
  Dip?: number;
  Dip_Direction?: number;
  DiscoverCd?: string;
  Lith1Cd: string;
  MappedBy: string;
  /** @format date-time */
  MappedDt?: string;
  MapSurface: string;
  PtLoggingEventId: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  Strike?: number;
  StructureType: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  lith1Cd: Lithology;
  mappedBy: Person;
  mapSurface: MapSurface;
  organization: Organization;
  ptLoggingEvent: PtLoggingEvent;
  structureType: StructType;
}

export interface Lithology {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CodingSystem: string;
  COMPGRP?: string;
  Description: string;
  DESDOM?: string;
  GLVC?: number;
  Group?: string;
  IsDefaultInd: boolean;
  LithologyId: string;
  ParentCd: string;
  SortOrder: number;
  codingSystem: CodingSystem;
  parentCd: ParentCode;
  ptGeologyLogs: PtGeologyLog[];
  ptMappingLogs: PtMappingLog[];
  rockMechanicLogs: RockMechanicLog[];
  specificGravityPtLogs: SpecificGravityPtLog[];
  structurePtLogs: StructurePtLog[];
}

export interface GeotMacroRoughness {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotMacroRoughnessId: string;
  IsDefaultInd: boolean;
  Jr_Rating: number;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotMatrix {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  GeotMatrixId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotMicroRoughness {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotMicroRoughnessId: string;
  IsDefaultInd: boolean;
  Jr_Rating: number;
  JrRatingDry: number;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface OpenJointSets {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  OpenJointSetsId: string;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotPersistence {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  GeotPersistenceId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotJa {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotJaId: string;
  IsDefaultInd: boolean;
  Ja_Rating: number;
  NoWaLatitudeLongitudeContact: boolean;
  SomeWaLatitudeLongitudeContact: boolean;
  SortOrder: number;
  WaLatitudeLongitudeContact: boolean;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotSrf {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotSRFId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  SRF_Rating: number;
  StressGT200: boolean;
  StressLT001: boolean;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotRockMassDomain {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotRockMassDomainId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface RockMassFabric {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  RockMassFabricId: string;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface RockMechanic {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  RockMechanicId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RockMechanicNm?: string;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  rockMechanicLogs: RockMechanicLog[];
}

export interface GeotStrength {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotStrengthId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  rockMechanicLogs: RockMechanicLog[];
}

export interface StructAngleSet {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructAngleSetId: string;
  rockMechanicLogs: RockMechanicLog[];
}

export interface StructRoughness {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructRoughnessId: string;
  rockMechanicLogs: RockMechanicLog[];
  structurePtLogs: StructurePtLog[];
}

export interface StructSpacing {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructSpacingId: string;
  rockMechanicLogs: RockMechanicLog[];
}

export interface StructWallContactType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructWallContactTypeId: string;
  rockMechanicLogs: RockMechanicLog[];
}

export interface StructWallRockCompetency {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  Ja_Rating: number;
  SortOrder: number;
  StructWallRockCompetencyId: string;
  rockMechanicLogs: RockMechanicLog[];
  structurePtLogs: StructurePtLog[];
}

export interface RockMechanicLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  RockMechanicLogId: string;
  ActiveInd: boolean;
  Alpha?: number;
  Beta?: number;
  CoreQuality: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  FiLatitudeLongitudeTexture: string;
  FiLatitudeLongitudeThickness: string;
  FiLatitudeLongitudeType: string;
  Fill_Min1: string;
  Fill_Min2: string;
  GroundWaterIndication: string;
  Hardness: string;
  HighAngle_60_90?: number;
  IntactRockStrengthStrong: string;
  IntactRockStrengthWeak?: string;
  IntervalLength?: number;
  Jn: string;
  Jr: string;
  JsonData?: string;
  Jw: string;
  Lithology: string;
  LoggedBy: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId: string;
  LongestPieceLengthUnitCode: string;
  LowAngle_0_30?: number;
  MacroRoughness: string;
  Matrix_Interval?: number;
  MatrixType: string;
  MicroRoughness: string;
  ModAngle_30_60?: number;
  OJ_Count?: number;
  OpenJointSets: string;
  Organization: string;
  Persistence: string;
  Priority: number;
  QJa: string;
  QJn: string;
  QJr: string;
  QJw: string;
  QSRF: string;
  RC_Weak_pct?: number;
  Recovery_Interval?: number;
  Recovery_pct?: number;
  ReportIncludeInd: boolean;
  RockMassDomain: string;
  RockMassFabric: string;
  RockMechanicId: string;
  RowStatus: number;
  RQD_Deere_pct?: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  Solid_Recovery_Interval?: number;
  Solid_Recovery_pct?: number;
  Strength: string;
  Struct_Freq_Per_Unit_Adj?: number;
  StructureAngleSet: string;
  StructureInt: string;
  StructureRoughness: string;
  StructureSpacing: string;
  StructureType: string;
  SubSampled: boolean;
  SupersededById?: string;
  Total_Core_Recovery_pct?: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  WaLatitudeLongitudeContactType: string;
  WaLatitudeLongitudeRockAltCd: string;
  WaLatitudeLongitudeRockAltInt: string;
  WaLatitudeLongitudeRockCompetency: string;
  WeatheringStrong: string;
  WeatheringWeak: string;
  coreQuality: CoreQuality;
  fiLatitudeLongitudeTexture: StructFillTexture;
  fiLatitudeLongitudeThickness: StructFillThickness;
  fiLatitudeLongitudeType: StructFillType;
  fillMin1: MinCode;
  fillMin2: MinCode;
  groundWaterIndication: GroundWaterIndication;
  hardness: GeotHardness;
  intactRockStrengthStrong: IntactRockStrength;
  jn: GeotJn;
  jr: GeotJr;
  jw: GeotJw;
  lithology: Lithology;
  loggedBy: Person;
  loggingEvent: LoggingEvent;
  longestPieceLengthUnit: Units;
  macroRoughness: GeotMacroRoughness;
  matrixType: GeotMatrix;
  microRoughness: GeotMicroRoughness;
  openJointSets: OpenJointSets;
  organization: LoggingEvent;
  persistence: GeotPersistence;
  qJa: GeotJa;
  qJn: GeotJn;
  qJr: GeotJr;
  qJw: GeotJw;
  qsrf: GeotSrf;
  rockMassDomain: GeotRockMassDomain;
  rockMassFabric: RockMassFabric;
  rockMechanic: RockMechanic;
  rowStatus: RowStatus;
  strength: GeotStrength;
  structureAngleSet: StructAngleSet;
  structureInt: Intensity;
  structureRoughness: StructRoughness;
  structureSpacing: StructSpacing;
  structureType: StructType;
  waLatitudeLongitudeContactType: StructWallContactType;
  waLatitudeLongitudeRockAltCd: AltCode;
  waLatitudeLongitudeRockAltInt: Intensity;
  waLatitudeLongitudeRockCompetency: StructWallRockCompetency;
  weatheringStrong: Weathering;
  weatheringWeak: Weathering;
}

export interface AltCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AltCodeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  ptGeologyLogs: PtGeologyLog[];
  rockMechanicLogs: RockMechanicLog[];
  shearLogs: ShearLog[];
  structurePtLogsViaAlt1Cd: StructurePtLog[];
  structurePtLogsViaAlt2Cd: StructurePtLog[];
}

export interface AltStyle {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AltStyleId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  ptGeologyLogs: PtGeologyLog[];
}

export interface ColourCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ColourCodeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  ptGeologyLogsViaLithColour_1: PtGeologyLog[];
  ptGeologyLogsViaLithColour_2: PtGeologyLog[];
}

export interface ColourTone {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ColourToneId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  ptGeologyLogs: PtGeologyLog[];
}

export interface LithGrainsize {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  LithGrainsizeId: string;
  SortOrder: number;
  ptGeologyLogs: PtGeologyLog[];
}

export interface LithTexture {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  LithTextureId: string;
  SortOrder: number;
  ptGeologyLogs: PtGeologyLog[];
}

export interface MinStyle {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MinStyleId: string;
  SortOrder: number;
  ptGeologyLogsViaMinStyle: PtGeologyLog[];
  ptGeologyLogsViaSulphStyle: PtGeologyLog[];
}

export interface LithRegOvpt {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  LithRegOvptId: string;
  SortOrder: number;
  ptGeologyLogs: PtGeologyLog[];
}

export interface VeinCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  VeinCodeId: string;
  ptGeologyLogs: PtGeologyLog[];
}

export interface VeinStyle {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  VeinStyleId: string;
  ptGeologyLogs: PtGeologyLog[];
}

export interface PtGeologyLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  PtGeologyLogId: string;
  ActiveInd: boolean;
  Alt_Code: string;
  Alt_Int: string;
  Alt_Style: string;
  Comments?: string;
  DataSource?: string;
  Dip?: number;
  JsonData?: string;
  Lith_Code: string;
  Lith_Colour_1: string;
  Lith_Colour_2: string;
  Lith_Colour_Tone: string;
  Lith_Grainsize: string;
  Lith_Structure: string;
  Lith_Texture: string;
  LoggedBy: string;
  /** @format date-time */
  LoggedDt?: string;
  Min_Code: string;
  Min_pct?: number;
  Min_Style: string;
  Priority: number;
  PtLoggingEventId: string;
  RegoLithologyProfile: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  Strike?: number;
  Sulph_Code: string;
  Sulph_pct?: number;
  Sulph_Style: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  Vein_Code: string;
  Vein_pct?: number;
  Vein_Style: string;
  Weathering: string;
  alt: AltCode;
  altInt: Intensity;
  altStyle: AltStyle;
  lith: Lithology;
  lithColour_1: ColourCode;
  lithColour_2: ColourCode;
  lithColourTone: ColourTone;
  lithGrainsize: LithGrainsize;
  lithStructure: StructType;
  lithTexture: LithTexture;
  loggedBy: Person;
  min: MinCode;
  minStyle: MinStyle;
  organization: Organization;
  ptLoggingEvent: PtLoggingEvent;
  regoLithologyProfile: LithRegOvpt;
  sulph: MinCode;
  sulphStyle: MinStyle;
  vein: VeinCode;
  veinStyle: VeinStyle;
  weathering: Weathering;
}

export interface Intensity {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Alteration: boolean;
  Description: string;
  IntensityId: string;
  IsDefaultInd: boolean;
  Mineral: boolean;
  Oxidation: boolean;
  Plane: boolean;
  SortOrder: number;
  Structure: boolean;
  Weathering: boolean;
  ptGeologyLogs: PtGeologyLog[];
  rockMechanicLogsViaStructureInt: RockMechanicLog[];
  rockMechanicLogsViaWaLatitudeLongitudeRockAltInt: RockMechanicLog[];
  structureLogs: StructureLog[];
  structurePtLogsViaAlbite: StructurePtLog[];
  structurePtLogsViaBiotite: StructurePtLog[];
  structurePtLogsViaCarboNationale: StructurePtLog[];
  structurePtLogsViaChlorite: StructurePtLog[];
  structurePtLogsViaHematite: StructurePtLog[];
  structurePtLogsViaIntensity: StructurePtLog[];
  structurePtLogsViaMagnetite: StructurePtLog[];
  structurePtLogsViaPyrite: StructurePtLog[];
  structurePtLogsViaSericite: StructurePtLog[];
  structurePtLogsViaSilica: StructurePtLog[];
}

export interface FacingDirection {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  FacingDirectionId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  structurePtLogs: StructurePtLog[];
}

export interface FractureStyle {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  FractureStyleId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  structurePtLogs: StructurePtLog[];
}

export interface Glvc {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GLVCId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  structurePtLogs: StructurePtLog[];
}

export interface StructShape {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructShapeId: string;
  structurePtLogs: StructurePtLog[];
}

export interface LineamentType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  LineamentTypeId: string;
  SortOrder: number;
  structurePtLogs: StructurePtLog[];
}

export interface ParageneticStage {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ParageneticStageId: string;
  SortOrder: number;
  structurePtLogs: StructurePtLog[];
}

export interface Relog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  RelogId: string;
  SortOrder: number;
  structurePtLogs: StructurePtLog[];
}

export interface StructPtMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructPTMethodId: string;
  structurePtLogs: StructurePtLog[];
}

export interface StructPtQuality {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructPTQualityId: string;
  structurePtLogs: StructurePtLog[];
}

export interface VeinTexture {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  VeinTextureId: string;
  structurePtLogs: StructurePtLog[];
}

export interface Vergence {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  VergenceId: string;
  structurePtLogs: StructurePtLog[];
}

export interface StructZone {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructZoneId: string;
  structurePtLogs: StructurePtLog[];
}

export interface StructurePtLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  StructurePtLogId: string;
  ActiveInd: boolean;
  Albite: string;
  Alpha?: number;
  Alt1Cd: string;
  Alt2Cd: string;
  Azimuth?: number;
  Beta?: number;
  Biotite: string;
  CarboNationale: string;
  Chlorite: string;
  Comments?: string;
  DataSource?: string;
  Depth: number;
  Dip_Calc?: number;
  Dip_Dir_Calc?: number;
  FacingDirection: string;
  FractureStyle: string;
  GLVC: string;
  Hematite: string;
  Intensity: string;
  Joint_Fill_Coating: string;
  JointApertureWidth?: number;
  JointFiLatitudeLongitudeMin: string;
  JointRoughness: string;
  JointShape: string;
  Lineament_Gamma?: number;
  LineamentType: string;
  LithCd: string;
  LoggingEventId: string;
  Magnetite: string;
  Min1Cd: string;
  Min2Cd: string;
  OrientationQuality: string;
  ParageneticStage: string;
  Plunge?: number;
  Priority: number;
  Pyrite: string;
  Relog: string;
  ReportIncludeInd: boolean;
  RL_Dip?: number;
  RL_Dip_Dir?: number;
  RowStatus: number;
  SelvedgeWidth?: number;
  Sericite: string;
  ShearSense: string;
  Silica: string;
  StructurePointMethod: string;
  StructurePointQuality: string;
  StructureType: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  VeinTexture: string;
  VeinWidth?: number;
  Vergence: string;
  WaLatitudeLongitudeRockStrength: string;
  WidthUnitCode: string;
  Zone: string;
  ZoneFrom?: number;
  ZoneTo?: number;
  ZoneWidth?: number;
  albite: Intensity;
  alt1Cd: AltCode;
  alt2Cd: AltCode;
  biotite: Intensity;
  carboNationale: Intensity;
  chlorite: Intensity;
  facingDirection: FacingDirection;
  fractureStyle: FractureStyle;
  glvc: Glvc;
  hematite: Intensity;
  intensity: Intensity;
  jointFillCoating: StructFillType;
  jointFiLatitudeLongitudeMin: MinCode;
  jointRoughness: StructRoughness;
  jointShape: StructShape;
  lineamentType: LineamentType;
  lithCd: Lithology;
  loggingEvent: LoggingEvent;
  magnetite: Intensity;
  min1Cd: MinCode;
  min2Cd: MinCode;
  organization: LoggingEvent;
  orientationQuality: OrientationQuality;
  parageneticStage: ParageneticStage;
  pyrite: Intensity;
  relog: Relog;
  rowStatus: RowStatus;
  sericite: Intensity;
  shearSense: MovementSense;
  silica: Intensity;
  structurePointMethod: StructPtMethod;
  structurePointQuality: StructPtQuality;
  structureType: StructType;
  veinTexture: VeinTexture;
  vergence: Vergence;
  waLatitudeLongitudeRockStrength: StructWallRockCompetency;
  widthUnit: Units;
  zone: StructZone;
}

export interface OrientationQuality {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  OrientationQualityId: string;
  SortOrder: number;
  coreRecoveryRunLogs: CoreRecoveryRunLog[];
  fractureCountLogs: FractureCountLog[];
  rockQualityDesignationLogs: RockQualityDesignationLog[];
  structurePtLogs: StructurePtLog[];
}

export interface CoreRecoveryRunLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CoreRecoveryRunLogId: string;
  ActiveInd: boolean;
  Comments?: string;
  Core_Block_From?: number;
  Core_Block_Interval?: number;
  Core_Block_To?: number;
  Core_Loss_Gain_Interval?: number;
  CoreDiameter: string;
  CoreLoss?: number;
  CoreOrientated: boolean;
  CoreRecoveryRunId: string;
  DataSource?: string;
  Degree_Of_Offset?: number;
  DepthFrom: number;
  DepthTo: number;
  IntervalLength?: number;
  JsonData?: string;
  LenC?: number;
  LoggedBy: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId: string;
  Organization: string;
  OrientationQuality: string;
  Priority: number;
  Recovery_Interval?: number;
  Recovery_pct?: number;
  ReportIncludeInd: boolean;
  RowStatus: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  Solid_Recovery_Interval?: number;
  Solid_Recovery_pct?: number;
  SupersededById?: string;
  Total_Core_Recovery_Interval?: number;
  Total_Core_Recovery_pct?: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  coreDiameter: CoreDiameter;
  coreRecoveryRun: CoreRecoveryRun;
  loggedBy: Person;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  orientationQuality: OrientationQuality;
  rowStatus: RowStatus;
}

export interface CycloneCleaning {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CycloneCleaningId: string;
  ActiveInd: boolean;
  CollarId: string;
  CycloneCleaningNm?: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: Collar;
  rowStatus: RowStatus;
  cycloneCleaningLogs: CycloneCleaningLog[];
}

export interface CycloneCleaningLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CycloneCleaningId: string;
  Depth: number;
  Organization: string;
  Rod_Number: number;
  ActiveInd: boolean;
  Comments?: string;
  CycloneCleaningLogId: string;
  DataSource?: string;
  DriLatitudeLongitudeOperator: string;
  LoggedBy: string;
  /** @format date-time */
  LoggedDt?: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  cycloneCleaning: CycloneCleaning;
  driLatitudeLongitudeOperator: Person;
  loggedBy: Person;
  rowStatus: RowStatus;
}

export interface RigSetup {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  RigSetupId: string;
  ActiveInd: boolean;
  Comments?: string;
  DataSource?: string;
  DownHoleSurveyDriller: string;
  DownHoleSurveyDrillerSignature?: string;
  /** @format date-time */
  DownHoleSurveyDrillerSignatureDt?: string;
  DownHoleSurveyDrillingContractor: string;
  DownHoleSurveyRigNo: string;
  DrillingCompany: string;
  DrillingSignature?: string;
  /** @format date-time */
  DrillingSignatureDt?: string;
  DrillPlanId: string;
  DrillSupervisor: string;
  FinalGeologist: string;
  FinalGeologistSignature?: string;
  /** @format date-time */
  FinalGeologistSignatureDt?: string;
  FinalInclination?: number;
  FinalMagAzimuth?: number;
  FinalSetupApprovedBy: string;
  FinalSetupDrillSupervisor: string;
  FinalSetupDrillSupervisorSignature?: string;
  /** @format date-time */
  FinalSetupDrillSupervisorSignatureDt?: string;
  FinalSetupSignature?: string;
  /** @format date-time */
  FinalSetupSignatureDt?: string;
  Organization: string;
  PadInspectionCompletedBy: string;
  PadInspectionSignature?: string;
  /** @format date-time */
  PadInspectionSignatureDt?: string;
  ReportIncludeInd: boolean;
  RigAlignmentToolDip?: number;
  RigAlignmentToolMagAzi?: number;
  RowStatus: number;
  SupersededById?: string;
  SurveyDepth?: number;
  SurveyDip?: number;
  SurveyMagAzi?: number;
  SurveyReference?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  downHoleSurveyDriller: Person;
  downHoleSurveyDrillingContractor: Company;
  downHoleSurveyRigNo: Machinery;
  drillingCompany: Company;
  drillPlan: DrillPlan;
  drillSupervisor: Person;
  finalGeologist: Person;
  finalSetupApprovedBy: Person;
  finalSetupDrillSupervisor: Person;
  organization: Organization;
  padInspectionCompletedBy: Person;
  rowStatus: RowStatus;
}

export interface Person {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Company: string;
  Description: string;
  Email?: string;
  IsDefaultInd: boolean;
  PersonId: string;
  PersonType: string;
  SortOrder: number;
  company: Company;
  personType: PersonType;
  collarsViaResponsiblePerson: Collar[];
  collarsViaResponsiblePerson2: Collar[];
  coreRecoveryRunLogs: CoreRecoveryRunLog[];
  cycloneCleaningLogsViaDriLatitudeLongitudeOperator: CycloneCleaningLog[];
  cycloneCleaningLogsViaLoggedBy: CycloneCleaningLog[];
  drillPlans: DrillPlan[];
  fractureCountLogs: FractureCountLog[];
  loggingEvents: LoggingEvent[];
  magSusLogs: MagSusLog[];
  ptGeologyLogs: PtGeologyLog[];
  ptMagSusLogs: PtMagSusLog[];
  ptMappingLogs: PtMappingLog[];
  ptSamplesViaLoggedBy: PtSample[];
  ptSamplesViaSampledBy: PtSample[];
  ptSampleQcsViaLoggedBy: PtSampleQc[];
  ptSampleQcsViaSampledBy: PtSampleQc[];
  rigSetupsViaDownHoleSurveyDriller: RigSetup[];
  rigSetupsViaDrillSupervisor: RigSetup[];
  rigSetupsViaFinalGeologist: RigSetup[];
  rigSetupsViaFinalSetupApprovedBy: RigSetup[];
  rigSetupsViaFinalSetupDrillSupervisor: RigSetup[];
  rigSetupsViaPadInspectionCompletedBy: RigSetup[];
  rockMechanicLogs: RockMechanicLog[];
  rockQualityDesignationLogs: RockQualityDesignationLog[];
  sitesViaGeologist: Site[];
  sitesViaValidatedBy: Site[];
  siteCoordinates: SiteCoordinate[];
  specificGravityPtLogs: SpecificGravityPtLog[];
  standardSampleQcs: StandardSampleQc[];
  structureLogs: StructureLog[];
  surveyLogs: SurveyLog[];
  xrfSamplesViaLoggedBy: XrfSample[];
  xrfSamplesViaSampledBy: XrfSample[];
  xrfSampleQcsViaLoggedBy: XrfSampleQc[];
  xrfSampleQcsViaSampledBy: XrfSampleQc[];
}

export interface GeologyCombinedLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  GeologyCombinedLogId: string;
  AC?: string;
  ActiveInd: boolean;
  AltAlbite?: string;
  AltBiotite?: string;
  AltCarbonate?: string;
  AltChlorite?: string;
  AltEpidote?: string;
  AltHematite?: string;
  AltLimonite?: string;
  AltMagnetite?: string;
  AltPyrite?: string;
  AltSericite?: string;
  AltSilica?: string;
  APY?: string;
  BQP?: number;
  CA?: string;
  CD?: string;
  CF?: string;
  ClastComp?: string;
  ClastDistribution?: string;
  Colour?: string;
  Comments?: string;
  COMPGRP?: string;
  COMPGRPLookup?: string;
  ContactRelation?: string;
  ContactTag?: string;
  Cp?: string;
  DepthFrom: number;
  DepthTo: number;
  GeologyCombinedId: string;
  GLVC?: number;
  GLVC3TSource?: string;
  GR?: string;
  GrainSize?: string;
  IntervalLength?: number;
  JsonData?: string;
  Lithology?: string;
  LithoSuperGr?: string;
  /** @format date-time */
  LoggedDt: string;
  LoggingEventId: string;
  Mag?: string;
  MatrixComp?: string;
  MatrixCompSecondary?: string;
  Midpoint?: number;
  MinPot?: number;
  MSVN_Pct?: number;
  MSVN_Thickness_cm?: number;
  Organization: string;
  Other?: string;
  Other_pct?: number;
  Po?: string;
  Po_MUD?: string;
  PQC?: number;
  Protolith?: string;
  Py?: string;
  PyGr?: string;
  PyMode?: string;
  PyMode1?: string;
  PyMode2?: string;
  Q?: string;
  QC?: number;
  QPC?: number;
  QT?: number;
  QuickLogInd: boolean;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SC?: string;
  SE?: string;
  SI?: string;
  Structure?: string;
  SupersededById?: string;
  Texture?: string;
  TUR?: string;
  Type_MSVN?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  Vein1_Pct?: number;
  Vein1_Thickness_cm?: number;
  Vein2_Pct?: number;
  Vein2_Thickness_cm?: number;
  Vein3_Pct?: number;
  Vein3_Thickness_cm?: number;
  Vein4_Pct?: number;
  Vein4_Thickness_cm?: number;
  Vein5_Pct?: number;
  Vein5_Thickness_cm?: number;
  Vein6_Pct?: number;
  Vein6_Thickness_cm?: number;
  VeinMin?: string;
  VeinMode?: string;
  VeinPct?: number;
  VeinText?: string;
  VG?: boolean;
  Weathering?: string;
  geologyCombined: GeologyCombined;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
}

export interface GeologyCombined {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  GeologyCombinedId: string;
  ActiveInd: boolean;
  CollarId: string;
  GeologyCombinedNm?: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  geologyCombinedLogs: GeologyCombinedLog[];
}

export interface Casing {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CasingId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  metaDataLogs: MetaDataLog[];
}

export interface CasingClass {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CasingClassId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  metaDataLogs: MetaDataLog[];
}

export interface CasingSize {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Casing_Diameter?: number;
  Casing_Diameter_UnitCode: string;
  CasingSizeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  casingDiameterUnit: Units;
  metaDataLogs: MetaDataLog[];
}

export interface MetaDataLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  MetaDataLogId: string;
  ActiveInd: boolean;
  Casing: string;
  CasingClass: string;
  CasingDepth?: number;
  CasingSize: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom: number;
  DepthTo: number;
  IntervalLength?: number;
  JsonData?: string;
  LoggingEventId: string;
  MetaDataId: string;
  Organization: string;
  Priority: number;
  Redox?: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  casing: Casing;
  casingClass: CasingClass;
  casingSize: CasingSize;
  loggingEvent: LoggingEvent;
  metaData: MetaData;
  organization: LoggingEvent;
  rowStatus: RowStatus;
}

export interface MetaData {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  MetaDataId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  MetaDataNm?: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: LoggingEvent;
  rowStatus: RowStatus;
  metaDataLogs: MetaDataLog[];
}

export interface LoggingEvent {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  LoggingEventId: string;
  Organization: string;
  ActiveInd: boolean;
  DataSource?: string;
  LoggedBy: string;
  /** @format date-time */
  LoggedOnDt: string;
  LoggingEventRef: string;
  LoggingEventType: string;
  LoggingReason?: string;
  PreviousLoggingEventId?: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  loggedBy: Person;
  loggingEventType: LoggingEventType;
  coreRecoveryRunsViaLoggingEvent: CoreRecoveryRun[];
  coreRecoveryRunsViaOrganization: CoreRecoveryRun[];
  coreRecoveryRunLogsViaLoggingEvent: CoreRecoveryRunLog[];
  coreRecoveryRunLogsViaOrganization: CoreRecoveryRunLog[];
  cycloneCleanings: CycloneCleaning[];
  drillMethods: DrillMethod[];
  fractureCountsViaLoggingEvent: FractureCount[];
  fractureCountsViaOrganization: FractureCount[];
  fractureCountLogsViaLoggingEvent: FractureCountLog[];
  fractureCountLogsViaOrganization: FractureCountLog[];
  geologyCombinedsViaLoggingEvent: GeologyCombined[];
  geologyCombinedsViaOrganization: GeologyCombined[];
  geologyCombinedLogsViaLoggingEvent: GeologyCombinedLog[];
  geologyCombinedLogsViaOrganization: GeologyCombinedLog[];
  magSussViaLoggingEvent: MagSus[];
  magSussViaOrganization: MagSus[];
  magSusLogsViaLoggingEvent: MagSusLog[];
  magSusLogsViaOrganization: MagSusLog[];
  metaDatasViaLoggingEvent: MetaData[];
  metaDatasViaOrganization: MetaData[];
  metaDataLogsViaLoggingEvent: MetaDataLog[];
  metaDataLogsViaOrganization: MetaDataLog[];
  rockMechanicsViaLoggingEvent: RockMechanic[];
  rockMechanicsViaOrganization: RockMechanic[];
  rockMechanicLogsViaLoggingEvent: RockMechanicLog[];
  rockMechanicLogsViaOrganization: RockMechanicLog[];
  rockQualityDesignationsViaLoggingEvent: RockQualityDesignation[];
  rockQualityDesignationsViaOrganization: RockQualityDesignation[];
  rockQualityDesignationLogsViaLoggingEvent: RockQualityDesignationLog[];
  rockQualityDesignationLogsViaOrganization: RockQualityDesignationLog[];
  shearsViaLoggingEvent: Shear[];
  shearsViaOrganization: Shear[];
  shearLogsViaLoggingEvent: ShearLog[];
  shearLogsViaOrganization: ShearLog[];
  specificGravityPtsViaLoggingEvent: SpecificGravityPt[];
  specificGravityPtsViaOrganization: SpecificGravityPt[];
  specificGravityPtLogsViaLoggingEvent: SpecificGravityPtLog[];
  specificGravityPtLogsViaOrganization: SpecificGravityPtLog[];
  structuresViaLoggingEvent: Structure[];
  structuresViaOrganization: Structure[];
  structureLogsViaLoggingEvent: StructureLog[];
  structureLogsViaOrganization: StructureLog[];
  structurePtLogsViaLoggingEvent: StructurePtLog[];
  structurePtLogsViaOrganization: StructurePtLog[];
  surveys: Survey[];
  surveyLogsViaLoggingEvent: SurveyLog[];
  surveyLogsViaOrganization: SurveyLog[];
}

export interface DrillMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillMethodId: string;
  ActiveInd: boolean;
  CollarId: string;
  DrillMethodNm?: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  loggingEvent: LoggingEvent;
  organization: Collar;
  rowStatus: RowStatus;
  drillMethodLogs: DrillMethodLog[];
}

export interface DrillSize {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DrillSizeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  drillMethodLogs: DrillMethodLog[];
}

export interface DrillType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DrillTypeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  drillMethodLogs: DrillMethodLog[];
  drillPlans: DrillPlan[];
}

export interface DrillMethodLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillMethodLogId: string;
  ActiveInd: boolean;
  Comments?: string;
  DepthFrom: number;
  DepthTo: number;
  DrillCompany: string;
  Driller1?: string;
  Driller2?: string;
  DrillMethodId: string;
  DrillRigType: string;
  DrillSize: string;
  DrillType: string;
  /** @format date-time */
  EndDt?: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleType: string;
  /** @format date-time */
  StartDt?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  drillCompany: Machinery;
  drillMethod: DrillMethod;
  drillRigType: Machinery;
  drillSize: DrillSize;
  drillType: DrillType;
  organization: Organization;
  rowStatus: RowStatus;
  sampleType: SampleType;
}

export interface Machinery {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  Company: string;
  ActiveInd: boolean;
  ClassificationCode: string;
  Description: string;
  IsDefaultInd: boolean;
  MachineryId: string;
  SortOrder: number;
  classification: MachineryClassification;
  company: Company;
  drillMethodLogsViaDrillCompany: DrillMethodLog[];
  drillMethodLogsViaDrillRigType: DrillMethodLog[];
  rigSetups: RigSetup[];
}

export interface Company {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CompanyId: string;
  CompanyType: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  companyType: CompanyType;
  collars: Collar[];
  collarCoordinateSurveyLogs: CollarCoordinateSurveyLog[];
  drillPrograms: DrillProgram[];
  machinerys: Machinery[];
  persons: Person[];
  rigSetupsViaDownHoleSurveyDrillingContractor: RigSetup[];
  rigSetupsViaDrillingCompany: RigSetup[];
  sites: Site[];
  siteCoordinates: SiteCoordinate[];
  surveyLogs: SurveyLog[];
  tenements: Tenement[];
}

export interface RigType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  DepthCapacity_m?: number;
  Description: string;
  DrillMethod?: string;
  IsDefaultInd: boolean;
  RigTypeId: string;
  SortOrder: number;
  drillPrograms: DrillProgram[];
}

export interface DrillPlanStatusHistory {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillPlanStatusHistoryId: string;
  ActiveInd: boolean;
  Comments?: string;
  DrillPlanId: string;
  /** @format date-time */
  ExpectedResumeOnDt?: string;
  FromStatus: string;
  Reason?: string;
  ToStatus: string;
  TransitionBy: string;
  /** @format date-time */
  TransitionOnDt: string;
  drillPlan: DrillPlan;
  fromStatus: DrillPlanStatus;
  toStatus: DrillPlanStatus;
}

export interface DrillPlanStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DrillPlanStatusId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  drillPlanStatusHistorysViaFromStatus: DrillPlanStatusHistory[];
  drillPlanStatusHistorysViaToStatus: DrillPlanStatusHistory[];
  drillPrograms: DrillProgram[];
}

export interface DrillProgram {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillProgram: string;
  ActiveInd: boolean;
  /** @format date-time */
  ActualEnd?: string;
  /** @format date-time */
  ActualStart?: string;
  Budget?: number;
  Contractor: string;
  DataSource?: string;
  DrillProgramId: string;
  Objectives?: string;
  Organization: string;
  /** @format date-time */
  PlannedEnd?: string;
  /** @format date-time */
  PlannedStart?: string;
  ProgramCode: string;
  ProgramType: string;
  Project: string;
  RigType: string;
  Status: string;
  Tenement: string;
  contractor: Company;
  organization: Organization;
  program: ProgramCode;
  programType: ProgramType;
  project: Project;
  rigType: RigType;
  status: DrillPlanStatus;
  tenement: Tenement;
  drillPatterns: DrillPattern[];
}

export interface DrillPattern {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillPattern: string;
  ActiveInd: boolean;
  Comments?: string;
  DrillPatternCode: string;
  DrillPatternId: string;
  DrillPatternType: string;
  DrillProgram: string;
  Organization: string;
  Orientation?: number;
  SpacingX?: number;
  SpacingY?: number;
  Target: string;
  drillPattern2: DrillPatternCode;
  drillPatternType: DrillPatternType;
  drillProgram: DrillProgram;
  organization: Organization;
  target: Target;
  drillPlans: DrillPlan[];
}

export interface HolePurposeDetail {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  HolePurpose: string;
  HolePurposeDetailId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  holePurpose: HolePurpose;
  drillPlans: DrillPlan[];
}

export interface HolePurpose {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Category?: string;
  Description: string;
  HolePurposeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  collars: Collar[];
  drillPlans: DrillPlan[];
  holePurposeDetails: HolePurposeDetail[];
}

export interface HoleType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CoreSize?: string;
  Description: string;
  HoleTypeId: string;
  IsDefaultInd: boolean;
  Method?: string;
  SortOrder: number;
  collars: Collar[];
  drillPlans: DrillPlan[];
}

export interface Phase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Phase: string;
  ActiveInd: boolean;
  Description?: string;
  PhaseId: string;
  Project: string;
  SortOrder?: number;
  collars: Collar[];
  drillPlans: DrillPlan[];
}

export interface Pit {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Pit: string;
  ActiveInd: boolean;
  Description?: string;
  PitId: string;
  Project: string;
  SortOrder?: number;
  collars: Collar[];
  drillPlans: DrillPlan[];
}

export interface Prospect {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Prospect: string;
  ActiveInd: boolean;
  Description?: string;
  Project: string;
  ProspectId: string;
  SortOrder?: number;
  project: Project;
  collars: Collar[];
  drillPlans: DrillPlan[];
}

export interface Zone {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  ZoneId: string;
  drillPlans: DrillPlan[];
}

export interface DrillPlan {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillPlanId: string;
  ActiveInd: boolean;
  DataSource?: string;
  DrillPattern: string;
  DrillPriority: number;
  DrillType: string;
  Grid: string;
  HolePurpose: string;
  HolePurposeDetail: string;
  HoleType: string;
  InfillTarget?: string;
  ODSPriority: number;
  Organization: string;
  Phase: string;
  Pit: string;
  PlannedAzimuth?: number;
  PlannedBy: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project: string;
  Prospect: string;
  QCInsertionRuleId?: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SitePrep?: string;
  SubTarget: string;
  SupersededById?: string;
  Target: string;
  Tenement: string;
  TWF?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  WaterTableDepth?: number;
  Zone: string;
  drillPattern: DrillPattern;
  drillPlan2: Hole;
  drillType: DrillType;
  gr: Grid;
  holePurpose: HolePurpose;
  holePurposeDetail: HolePurposeDetail;
  holeType: HoleType;
  organization: Organization;
  phase: Phase;
  pit: Pit;
  plannedBy: Person;
  project: Project;
  prospect: Prospect;
  subTarget: SubTarget;
  target: Target;
  tenement: Tenement;
  zone: Zone;
  drillPlanStatusHistorys: DrillPlanStatusHistory[];
  rigSetups: RigSetup[];
}

export interface Grid {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Datum?: string;
  Description: string;
  EPSG?: number;
  GridId: string;
  IsDefaultInd: boolean;
  IsProjected: boolean;
  Proj4Text?: string;
  Projection?: string;
  SortOrder: number;
  SRID: number;
  Units?: string;
  collars: Collar[];
  collarCoordinateSurveyLogs: CollarCoordinateSurveyLog[];
  drillPlans: DrillPlan[];
  siteCoordinates: SiteCoordinate[];
  surveyLogs: SurveyLog[];
}

export interface CollarCoordinateSurveyLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CollarCoordinateSurveyLogId: string;
  ActiveInd: boolean;
  CollarId: string;
  Comments?: string;
  DataSource?: string;
  Easting?: number;
  Grid: string;
  Instrument: string;
  IsDeleted?: boolean;
  Northing?: number;
  Organization: string;
  Priority: number;
  RL?: number;
  RLSource?: string;
  RowStatus: number;
  SurveyBy?: string;
  SurveyCompany: string;
  SurveyMethod: string;
  /** @format date-time */
  SurveyOnDt?: string;
  Validated?: boolean;
  ValidatedStatus: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  collar: Collar;
  gr: Grid;
  instrument: Instrument;
  organization: Organization;
  rowStatus: RowStatus;
  surveyCompany: Company;
  surveyMethod: SurveyMethod;
  collarsViaNeCollarCoordinateSurveyLog: Collar[];
  collarsViaRlCollarCoordinateSurveyLog: Collar[];
}

export interface RowStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: number;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  RowStatusId: string;
  SortOrder: number;
  collars: Collar[];
  collarCoordinateSurveyLogs: CollarCoordinateSurveyLog[];
  coreRecoveryRuns: CoreRecoveryRun[];
  coreRecoveryRunLogs: CoreRecoveryRunLog[];
  cycloneCleanings: CycloneCleaning[];
  cycloneCleaningLogs: CycloneCleaningLog[];
  drillMethods: DrillMethod[];
  drillMethodLogs: DrillMethodLog[];
  fractureCounts: FractureCount[];
  fractureCountLogs: FractureCountLog[];
  geologyCombineds: GeologyCombined[];
  magSuss: MagSus[];
  magSusLogs: MagSusLog[];
  metaDatas: MetaData[];
  metaDataLogs: MetaDataLog[];
  ptSamples: PtSample[];
  ptSampleQcs: PtSampleQc[];
  rigSetups: RigSetup[];
  rockMechanics: RockMechanic[];
  rockMechanicLogs: RockMechanicLog[];
  rockQualityDesignations: RockQualityDesignation[];
  rockQualityDesignationLogs: RockQualityDesignationLog[];
  samples: Sample[];
  sampleQcs: SampleQc[];
  sampleRegisters: SampleRegister[];
  shears: Shear[];
  shearLogs: ShearLog[];
  specificGravityPts: SpecificGravityPt[];
  specificGravityPtLogs: SpecificGravityPtLog[];
  standardSampleQcs: StandardSampleQc[];
  structures: Structure[];
  structureLogs: StructureLog[];
  structurePtLogs: StructurePtLog[];
  surveys: Survey[];
  surveyLogs: SurveyLog[];
  xrfSamples: XrfSample[];
  xrfSampleQcs: XrfSampleQc[];
}

export interface SampleRegister {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  SampleId: string;
  ActiveInd: boolean;
  AttributeGroup?: string;
  ChkType?: string;
  DataSource?: string;
  DispatchCount: number;
  IsLab: boolean;
  JsonData?: string;
  /** @format date-time */
  LastDispatchedDt?: string;
  LastLabDispatchId: string;
  MigrationPreviousNm?: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleNm: string;
  SourceTable?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  lastLabDispatch: LabDispatch;
  rowStatus: RowStatus;
  assays: Assay[];
  ptSamples: PtSample[];
  ptSampleQcsViaOriginalSample: PtSampleQc[];
  ptSampleQcsViaSample: PtSampleQc[];
  samples: Sample[];
  sampleQcsViaHistoricSample: SampleQc[];
  sampleQcsViaOriginalSample: SampleQc[];
  sampleQcsViaSample: SampleQc[];
  standardSampleQcsViaHistoricSample: StandardSampleQc[];
  standardSampleQcsViaOrganization: StandardSampleQc[];
  standardSampleQcsViaOriginalSample: StandardSampleQc[];
  standardSampleQcsViaSample: StandardSampleQc[];
  xrfHeaders: XrfHeader[];
  xrfSamples: XrfSample[];
  xrfSampleQcsViaOriginalSample: XrfSampleQc[];
  xrfSampleQcsViaSample: XrfSampleQc[];
}

export interface XrfHeader {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  XRFHeaderId: string;
  /** @format date-time */
  ActionDt: string;
  ActiveInd: boolean;
  BagType: string;
  Collimated: boolean;
  DataSource?: string;
  Inspector?: string;
  InstrumentSN?: string;
  JsonData?: string;
  Mode: string;
  Reading: string;
  Repeat: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleId: string;
  SourceRowNumber: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  bagType: XrfBagType;
  organization: Organization;
  sample: SampleRegister;
  xrfs: Xrf[];
}

export interface Xrf {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  XRFId: string;
  ActiveInd: boolean;
  AssayResult: string;
  AssayResultNum?: number;
  BatchNo: string;
  Element: string;
  GenericMethod: string;
  LabCode: string;
  LabElement: string;
  OriginalMethod: string;
  PassFail?: string;
  Preferred: number;
  Reading: string;
  Repeat: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleId: string;
  SourceRowNumber: number;
  SupersededById?: string;
  sysResult?: number;
  UnitCode: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  XRFHeaderId: string;
  batchNo: AssayBatch;
  element: AssayElement;
  lab: AssayBatch;
  labElement: AssayLabElementAlias;
  organization: Organization;
  originalMethod: AssayLabMethod;
  unit: Units;
  xrfHeader: XrfHeader;
}

export interface AssayLabMethod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  LabCode: string;
  LabMethod: string;
  ActiveInd: boolean;
  AssayLabMethodId: string;
  ChargeWeightUnitCode: string;
  DataSource?: string;
  Description?: string;
  GenericMethod: string;
  chargeWeightUnit: Units;
  genericMethod: AssayMethodGeneric;
  lab: AssayLab;
  assaysViaGenericMethod: Assay[];
  assaysViaOriginalMethod: Assay[];
  xrfs: Xrf[];
}

export interface FilteredSetParameter {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  FilteredSetParameterId: string;
  ActiveInd: boolean;
  ConditionalParameterTypeCd: string;
  ConditionalValue?: string;
  Description?: string;
  DisplayName?: string;
  EffectiveValue?: string;
  FilteredSetId: string;
  HasRangeValues?: boolean;
  IsRequired: boolean;
  /** @format date-time */
  MaxValueDate?: string;
  MaxValueDecimal?: number;
  MaxValueInt?: number;
  /** @format date-time */
  MinValueDate?: string;
  MinValueDecimal?: number;
  MinValueInt?: number;
  ParameterGroup?: string;
  ParameterOrder: number;
  ParameterTypeCd: string;
  ParameterValueBit?: boolean;
  /** @format date-time */
  ParameterValueDate?: string;
  ParameterValueDecimal?: number;
  ParameterValueGuid?: string;
  ParameterValueInt?: number;
  ParameterValueText?: string;
  conditionalParameterTypeCd: ParameterType;
  filteredSet: Filteredset;
  parameterTypeCd: ParameterType;
}

export interface ParameterType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ParameterTypeId: string;
  ActiveInd: boolean;
  DataType: string;
  DecimalPrecision?: number;
  DecimalScale?: number;
  DefaultValue?: string;
  Description?: string;
  DisplayFormat?: string;
  ErrorMessage?: string;
  IsRequiredInd: boolean;
  MaxLength?: number;
  MaxValue?: number;
  MinValue?: number;
  ParameterGroup?: string;
  ParameterTypeCd: string;
  ParameterTypeNm: string;
  ParentParameterTypeCd: string;
  SortOrder: number;
  UnitCode: string;
  ValidationRule?: string;
  parentParameterTypeCd: ParameterType;
  unit: Units;
  filteredSetParametersViaConditionalParameterTypeCd: FilteredSetParameter[];
  filteredSetParametersViaParameterTypeCd: FilteredSetParameter[];
}

export interface Units {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  UnitCode: string;
  ActiveInd: boolean;
  IsDefaultInd: boolean;
  SortOrder: number;
  UnitDescription?: string;
  UnitsId: string;
  UnitType: string;
  unitType: UnitType;
  assays: Assay[];
  assayElements: AssayElement[];
  assayLabMethods: AssayLabMethod[];
  casingSizes: CasingSize[];
  parameterTypes: ParameterType[];
  ptSamples: PtSample[];
  qcReferenceValues: QcReferenceValue[];
  reportingTypes: ReportingType[];
  rockMechanicLogs: RockMechanicLog[];
  rockQualityDesignationLogs: RockQualityDesignationLog[];
  samplesViaSampleAreaUnit: Sample[];
  samplesViaSampleWeightUnit: Sample[];
  sampleQcs: SampleQc[];
  sites: Site[];
  specificGravityPtLogsViaDiameterUnit: SpecificGravityPtLog[];
  specificGravityPtLogsViaLengthUnit: SpecificGravityPtLog[];
  specificGravityPtLogsViaUnit: SpecificGravityPtLog[];
  specificGravityPtLogsViaWeightUnit: SpecificGravityPtLog[];
  structurePtLogs: StructurePtLog[];
  xrfs: Xrf[];
  xrfSamples: XrfSample[];
}

export interface QcFilteredset {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  QCFilteredsetId: string;
  /** @format date-time */
  EffectiveDt: string;
  Element: string;
  ElementGroup?: string;
  /** @format date-time */
  ExpiryDt?: string;
  FilterClassification: string;
  FilterDescription?: string;
  FilterType: string;
  FilterValue: string;
  GradeRangeNm?: string;
  LabCode: string;
  LabDescription?: string;
  LabPriority?: number;
  MaxGrade?: number;
  MinGrade?: number;
  Notes?: string;
  StatisticalLimits?: string;
  Target?: string;
  TargetType?: string;
  UnitCode?: string;
  element: AssayElement;
  lab: AssayLab;
}

export interface QcGradeRange {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Class: string;
  Element: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  Lower: number;
  QCGradeRangeId: string;
  SortOrder: number;
  Threshold: number;
  Upper: number;
  element: AssayElement;
}

export interface QcStatisticalLimits {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Element: string;
  Description?: string;
  ElementGroup: string;
  FailureLimitSigma: number;
  QCStatisticalLimitsId: string;
  WarningLimitSigma: number;
}

export interface AssayElement {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Element: string;
  ActiveInd: boolean;
  AssayElementId: string;
  Description?: string;
  ElementGroup: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  SystemUnits: string;
  elementGroup: AssayElementGroup;
  systemUnits: Units;
  assayLabElementAliass: AssayLabElementAlias[];
  qcFilteredsets: QcFilteredset[];
  qcGradeRanges: QcGradeRange[];
  qcReferenceValues: QcReferenceValue[];
  qcStatisticalLimitss: QcStatisticalLimits[];
  xrfs: Xrf[];
}

export interface AssayLabElementAlias {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  LabCode: string;
  LabElement: string;
  ActiveInd: boolean;
  AssayLabElementAliasId: string;
  DataSource?: string;
  Element: string;
  Repeat: string;
  element: AssayElement;
  lab: AssayLab;
  assaysViaElement: Assay[];
  assaysViaLabElement: Assay[];
  xrfs: Xrf[];
}

export interface AssayLab {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  LabCode: string;
  ActiveInd: boolean;
  AssayLabId: string;
  DataSource?: string;
  Email?: string;
  IsDefaultInd: boolean;
  LabContact1?: string;
  LabContact2?: string;
  LabContact3?: string;
  LabDescription: string;
  LabLocation?: string;
  RackSize?: number;
  SortOrder: number;
  WebSite?: string;
  assayBatchs: AssayBatch[];
  assayLabElementAliass: AssayLabElementAlias[];
  assayLabMethods: AssayLabMethod[];
  qcFilteredsets: QcFilteredset[];
  qcInsertionRules: QcInsertionRule[];
}

export interface AssayBatchDetail {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  BatchNo: string;
  LabCode: string;
  LabElement: string;
  OriginalMethod: string;
  ActiveInd: boolean;
  AssayBatchDetailId: string;
  Element?: string;
  GenericMethod?: string;
  Repeat?: string;
  UnitCode?: string;
  batchNo: AssayBatch;
  lab: AssayBatch;
}

export interface AssayBatch {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  BatchNo: string;
  LabCode: string;
  ActiveInd: boolean;
  AssayBatchId: string;
  BatchStatus: string;
  Comments?: string;
  ContractId?: string;
  /** @format date-time */
  DispatchedDt?: string;
  DispatchNo?: string;
  /** @format date-time */
  LabFinalDt?: string;
  /** @format date-time */
  LabJobDt?: string;
  /** @format date-time */
  LabPrelimDt?: string;
  /** @format date-time */
  LabReceivedDt?: string;
  LabSamplePrep?: string;
  /** @format date-time */
  MergeDt: string;
  ResultsCount?: number;
  ResultsMerged?: number;
  SampleCount?: number;
  SamplesMerged?: number;
  SourceFile?: string;
  Validated: boolean;
  /** @format date-time */
  ValidatedDt?: string;
  batchStatus: AssayBatchStatus;
  lab: AssayLab;
  assaysViaBatchNo: Assay[];
  assaysViaLab: Assay[];
  assayBatchDetailsViaBatchNo: AssayBatchDetail[];
  assayBatchDetailsViaLab: AssayBatchDetail[];
  xrfsViaBatchNo: Xrf[];
  xrfsViaLab: Xrf[];
}

export interface Assay {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  AssayId: string;
  Organization: string;
  ActiveInd: boolean;
  AssayClassification: string;
  AssayResult: string;
  AssayResultNum?: number;
  BatchNo: string;
  Element: string;
  GenericMethod: string;
  JsonData?: string;
  LabCode: string;
  LabElement: string;
  LabSequence?: number;
  LimitLower?: number;
  LimitUpper?: number;
  OriginalMethod: string;
  PassFail?: string;
  Preferred: number;
  Reading?: string;
  Repeat: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SampleId: string;
  SourceRowNumber: number;
  SupersededById?: string;
  sysAssayStatus?: string;
  sysResult?: number;
  UnitCode: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  assayClassification: AssayClassification;
  batchNo: AssayBatch;
  element: AssayLabElementAlias;
  genericMethod: AssayLabMethod;
  lab: AssayBatch;
  labElement: AssayLabElementAlias;
  organization: Organization;
  originalMethod: AssayLabMethod;
  sample: SampleRegister;
  unit: Units;
}

export interface Organization {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  ActiveInd: boolean;
  Description?: string;
  OrganizationId: string;
  SortOrder?: number;
  assays: Assay[];
  collarCoordinateSurveyLogs: CollarCoordinateSurveyLog[];
  drillMethodLogs: DrillMethodLog[];
  drillPatterns: DrillPattern[];
  drillPlans: DrillPlan[];
  drillPrograms: DrillProgram[];
  holes: Hole[];
  ptGeologyLogs: PtGeologyLog[];
  ptMagSusLogs: PtMagSusLog[];
  ptMappingLogs: PtMappingLog[];
  ptSamples: PtSample[];
  ptSampleQcs: PtSampleQc[];
  rigSetups: RigSetup[];
  sites: Site[];
  siteCoordinates: SiteCoordinate[];
  standardSamples: StandardSample[];
  targets: Target[];
  xrfs: Xrf[];
  xrfHeaders: XrfHeader[];
  xrfSampleQcs: XrfSampleQc[];
  xrfStandardSamples: XrfStandardSample[];
}

export interface HoleName {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  HoleNameId: string;
  ActiveInd: boolean;
  HoleId: string;
  HoleNm?: string;
  IsPrimary: boolean;
  NameType?: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  hole: Hole;
}

export interface Hole {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  HoleId: string;
  ActiveInd: boolean;
  HoleStatus: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  holeStatus: HoleStatus;
  organization: Organization;
  collarsViaCollar2: Collar[];
  collarsViaOrganization: Collar[];
  drillPlans: DrillPlan[];
  holeNames: HoleName[];
}

export interface CollarType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CollarTypeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  collars: Collar[];
}

export interface Section {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SectionId: string;
  SortOrder: number;
  collars: Collar[];
}

export interface ValidationError {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ValidationErrorId: string;
  ActiveInd: boolean;
  CollarId: string;
  ErrorsJson?: string;
  collar: Collar;
}

export interface Collar {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CollarId: string;
  ActiveInd: boolean;
  ApprovedInd: boolean;
  CasingDepth?: number;
  CollarType: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  DataSource: string;
  Easting?: number;
  ExplorationCompany: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid: string;
  HolePurpose: string;
  HolePurposeDetail?: string;
  HoleType: string;
  LoggingEventId: string;
  ModelUseInd: boolean;
  NECollarCoordinateSurveyLogId: string;
  Northing?: number;
  Organization: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase: string;
  Pit: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project: string;
  Prospect: string;
  Redox?: string;
  ReportIncludeInd: boolean;
  ResponsiblePerson: string;
  ResponsiblePerson2: string;
  RL?: number;
  RLCollarCoordinateSurveyLogId: string;
  RowStatus: number;
  Section: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget: string;
  SupersededById?: string;
  Target: string;
  Tenement: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
  collar2: Hole;
  collarType: CollarType;
  explorationCompany: Company;
  gr: Grid;
  holePurpose: HolePurpose;
  holeType: HoleType;
  neCollarCoordinateSurveyLog: CollarCoordinateSurveyLog;
  organization: Hole;
  phase: Phase;
  pit: Pit;
  project: Project;
  prospect: Prospect;
  responsiblePerson: Person;
  responsiblePerson2: Person;
  rlCollarCoordinateSurveyLog: CollarCoordinateSurveyLog;
  rowStatus: RowStatus;
  section: Section;
  subTarget: SubTarget;
  target: Target;
  tenement: Tenement;
  collarCoordinateSurveyLogs: CollarCoordinateSurveyLog[];
  coreRecoveryRuns: CoreRecoveryRun[];
  cycloneCleaningsViaCollar: CycloneCleaning[];
  cycloneCleaningsViaOrganization: CycloneCleaning[];
  drillMethodsViaCollar: DrillMethod[];
  drillMethodsViaOrganization: DrillMethod[];
  fractureCounts: FractureCount[];
  geologyCombineds: GeologyCombined[];
  labDispatchs: LabDispatch[];
  magSuss: MagSus[];
  metaDatas: MetaData[];
  rockMechanics: RockMechanic[];
  rockQualityDesignations: RockQualityDesignation[];
  samplesViaCollar: Sample[];
  samplesViaOrganization: Sample[];
  sampleDispatchs: SampleDispatch[];
  sampleQcsViaCollar: SampleQc[];
  sampleQcsViaOrganization: SampleQc[];
  shears: Shear[];
  specificGravityPts: SpecificGravityPt[];
  structures: Structure[];
  surveysViaCollar: Survey[];
  surveysViaOrganization: Survey[];
  validationErrors: ValidationError[];
  xrfSamplesViaCollar: XrfSample[];
  xrfSamplesViaOrganization: XrfSample[];
}

export interface Project {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Project: string;
  ActiveInd: boolean;
  Description?: string;
  Organization: string;
  ProjectId: string;
  SortOrder?: number;
  collars: Collar[];
  drillPlans: DrillPlan[];
  drillPrograms: DrillProgram[];
  filteredsets: Filteredset[];
  prospects: Prospect[];
}

export interface EntityTypeRelationship {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  EntityTypeRelationshipId: string;
  ActiveInd: boolean;
  ChildEntityType: string;
  Description?: string;
  JoinCondition: string;
  ParentEntityType: string;
  RelationshipType: string;
  childEntityType: EntityTypeConfig;
  parentEntityType: EntityTypeConfig;
}

export interface EntityTypeConfig {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  EntityTypeConfigId: string;
  ActiveInd: boolean;
  ColumnNm: string;
  Description?: string;
  EntityType: string;
  PrimaryKeyColumnNm: string;
  SchemaNm: string;
  TableNm: string;
  entityTypeRelationshipsViaChildEntityType: EntityTypeRelationship[];
  entityTypeRelationshipsViaParentEntityType: EntityTypeRelationship[];
  filteredSetEntitys: FilteredSetEntity[];
}

export interface FilteredSetEntity {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  FilteredSetEntityId: string;
  ActiveInd: boolean;
  EntityId: string;
  EntityType: string;
  FilteredSetId: string;
  entityType: EntityTypeConfig;
  filteredSet: Filteredset;
}

export interface Filteredset {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  FilteredSetId: string;
  ActiveInd: boolean;
  Description?: string;
  FilteredSetCd: string;
  FilteredSetNm: string;
  IsSharedInd: boolean;
  Project: string;
  project: Project;
  filteredSetEntitys: FilteredSetEntity[];
  filteredSetParameters: FilteredSetParameter[];
  filteredSetShares: FilteredSetShare[];
}

export interface Role {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Role: string;
  Comments?: string;
  Description?: string;
  Permissions?: string;
  RoleId: string;
  userRoles: UserRole[];
}

export interface UserRole {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  UserRoleId: string;
  Comments?: string;
  /** @format date-time */
  EffectiveEndDt?: string;
  /** @format date-time */
  EffectiveStartDt: string;
  Role: string;
  UserNm: string;
  role: Role;
  userNm: User;
}

export interface User {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  UserNm: string;
  Comments?: string;
  DisplayNm: string;
  Email?: string;
  FailedLoginAttempts: number;
  IsLockedInd: boolean;
  /** @format date-time */
  LastLoginDt?: string;
  /** @format date-time */
  LastPasswordChangeDt?: string;
  /** @format date-time */
  LockedUntilDt?: string;
  MustChangePasswordInd: boolean;
  PasswordHash?: string;
  UserId: string;
  UserStatus: string;
  filteredSetShares: FilteredSetShare[];
  userRoles: UserRole[];
}

export interface FilteredSetShare {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  FilteredSetShareId: string;
  ActiveInd: boolean;
  FilteredSetId: string;
  PermissionType: string;
  UserNm: string;
  filteredSet: Filteredset;
  userNm: User;
}

export interface UpdateUserDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  UserNm?: string;
  Comments?: string;
  DisplayNm?: string;
  Email?: string;
  FailedLoginAttempts?: number;
  IsLockedInd?: boolean;
  /** @format date-time */
  LastLoginDt?: string;
  /** @format date-time */
  LastPasswordChangeDt?: string;
  /** @format date-time */
  LockedUntilDt?: string;
  MustChangePasswordInd?: boolean;
  PasswordHash?: string;
  UserId?: string;
  UserStatus?: string;
  filteredSetShares?: FilteredSetShare[];
  userRoles?: UserRole[];
}

export interface LoginDto {
  /**
   * The username of the user
   * @example "johndoe"
   */
  userNm: string;
  /**
   * The password of the user
   * @example "securePassword123"
   */
  password: string;
}

export interface LoginResponseDto {
  /**
   * JWT access token
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  accessToken: string;
  /**
   * JWT refresh token
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  refreshToken: string;
  user: {
    userNm: string;
    displayName: string;
    roles: string[];
  };
}

export interface RefreshTokenDto {
  /**
   * The refresh token issued during login or previous refresh
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  refreshToken: string;
}

export interface RefreshResponseDto {
  /**
   * New JWT access token
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  accessToken: string;
  /**
   * New JWT refresh token
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  refreshToken: string;
}

export interface LookupTableResponse {
  /** The lookup sequence number */
  lookupSequence: number;
  /** The lookup table data as a JSON string */
  lookupData: string;
  /** The schema table data as a JSON string */
  schemaData: string;
}

export interface CreateHoleNmPrefixDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  HoleNmPrefixId?: string;
  ActiveInd?: boolean;
  DrillType?: string;
  HolePurpose?: string;
  Organization?: string;
  Prefix?: string;
  Project?: string;
  Prospect?: string;
  SortOrder?: number;
  Target?: string;
}

export interface HoleNmPrefix {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  HoleNmPrefixId: string;
  ActiveInd: boolean;
  DrillType?: string;
  HolePurpose?: string;
  Organization: string;
  Prefix: string;
  Project?: string;
  Prospect?: string;
  SortOrder?: number;
  Target?: string;
}

export interface UpdateHoleNmPrefixDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  HoleNmPrefixId?: string;
  ActiveInd?: boolean;
  DrillType?: string;
  HolePurpose?: string;
  Organization?: string;
  Prefix?: string;
  Project?: string;
  Prospect?: string;
  SortOrder?: number;
  Target?: string;
}

export interface CreateOrganizationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  ActiveInd?: boolean;
  Description?: string;
  OrganizationId?: string;
  SortOrder?: number;
}

export interface UpdateOrganizationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  ActiveInd?: boolean;
  Description?: string;
  OrganizationId?: string;
  SortOrder?: number;
  assays?: Assay[];
  collarCoordinateSurveyLogs?: CollarCoordinateSurveyLog[];
  drillMethodLogs?: DrillMethodLog[];
  drillPatterns?: DrillPattern[];
  drillPlans?: DrillPlan[];
  drillPrograms?: DrillProgram[];
  holes?: Hole[];
  ptGeologyLogs?: PtGeologyLog[];
  ptMagSusLogs?: PtMagSusLog[];
  ptMappingLogs?: PtMappingLog[];
  ptSamples?: PtSample[];
  ptSampleQcs?: PtSampleQc[];
  rigSetups?: RigSetup[];
  sites?: Site[];
  siteCoordinates?: SiteCoordinate[];
  standardSamples?: StandardSample[];
  targets?: Target[];
  xrfs?: Xrf[];
  xrfHeaders?: XrfHeader[];
  xrfSampleQcs?: XrfSampleQc[];
  xrfStandardSamples?: XrfStandardSample[];
}

export interface CreatePhaseDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Phase?: string;
  ActiveInd?: boolean;
  Description?: string;
  PhaseId?: string;
  Project?: string;
  SortOrder?: number;
}

export interface UpdatePhaseDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Phase?: string;
  ActiveInd?: boolean;
  Description?: string;
  PhaseId?: string;
  Project?: string;
  SortOrder?: number;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
}

export interface CreatePitDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Pit?: string;
  ActiveInd?: boolean;
  Description?: string;
  PitId?: string;
  Project?: string;
  SortOrder?: number;
}

export interface UpdatePitDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Pit?: string;
  ActiveInd?: boolean;
  Description?: string;
  PitId?: string;
  Project?: string;
  SortOrder?: number;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
}

export interface CreateProjectDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Project?: string;
  ActiveInd?: boolean;
  Description?: string;
  Organization?: string;
  ProjectId?: string;
  SortOrder?: number;
}

export interface UpdateProjectDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Project?: string;
  ActiveInd?: boolean;
  Description?: string;
  Organization?: string;
  ProjectId?: string;
  SortOrder?: number;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
  drillPrograms?: DrillProgram[];
  filteredsets?: Filteredset[];
  prospects?: Prospect[];
}

export interface CreateProspectDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Prospect?: string;
  ActiveInd?: boolean;
  Description?: string;
  Project?: string;
  ProspectId?: string;
  SortOrder?: number;
}

export interface UpdateProspectDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Prospect?: string;
  ActiveInd?: boolean;
  Description?: string;
  Project?: string;
  ProspectId?: string;
  SortOrder?: number;
  project?: Project;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
}

export interface CreateSectionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SectionId?: string;
  SortOrder?: number;
}

export interface UpdateSectionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SectionId?: string;
  SortOrder?: number;
  collars?: Collar[];
}

export interface CreateSubTargetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SubTarget?: string;
  ActiveInd?: boolean;
  Description?: string;
  SortOrder?: number;
  SubTargetId?: string;
  Target?: string;
}

export interface UpdateSubTargetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SubTarget?: string;
  ActiveInd?: boolean;
  Description?: string;
  SortOrder?: number;
  SubTargetId?: string;
  Target?: string;
  target?: Target;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
}

export interface CreateTargetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Target?: string;
  ActiveInd?: boolean;
  CentroidEasting?: number;
  CentroidNorthing?: number;
  Description?: string;
  Organization?: string;
  Priority?: number;
  Project?: string;
  Radius_m?: number;
  SortOrder?: number;
  TargetCode?: string;
  TargetId?: string;
  TargetType?: string;
  Tenement?: string;
}

export interface UpdateTargetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Target?: string;
  ActiveInd?: boolean;
  CentroidEasting?: number;
  CentroidNorthing?: number;
  Description?: string;
  Organization?: string;
  Priority?: number;
  Project?: string;
  Radius_m?: number;
  SortOrder?: number;
  TargetCode?: string;
  TargetId?: string;
  TargetType?: string;
  Tenement?: string;
  organization?: Organization;
  tenement?: Tenement;
  collars?: Collar[];
  drillPatterns?: DrillPattern[];
  drillPlans?: DrillPlan[];
  subTargets?: SubTarget[];
}

export interface CreateTenementDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Tenement?: string;
  ActiveInd?: boolean;
  AnnExpRent?: number;
  CostCd?: string;
  DataSource?: string;
  /** @format date-time */
  EndDt?: string;
  /** @format date-time */
  GrantDt?: string;
  Holder?: string;
  LeaseStatus?: string;
  Organization?: string;
  /** @format date-time */
  RegDt?: string;
  RegStatus?: string;
  /** @format date-time */
  StartDt?: string;
  TenementId?: string;
}

export interface UpdateTenementDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Tenement?: string;
  ActiveInd?: boolean;
  AnnExpRent?: number;
  CostCd?: string;
  DataSource?: string;
  /** @format date-time */
  EndDt?: string;
  /** @format date-time */
  GrantDt?: string;
  Holder?: string;
  LeaseStatus?: string;
  Organization?: string;
  /** @format date-time */
  RegDt?: string;
  RegStatus?: string;
  /** @format date-time */
  StartDt?: string;
  TenementId?: string;
  costCd?: CostCodes;
  holder?: Company;
  leaseStatus?: LeaseStatus;
  regStatus?: LeaseStatus;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
  drillPrograms?: DrillProgram[];
  sites?: Site[];
  targets?: Target[];
}

export interface CreateZoneDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ZoneId?: string;
}

export interface UpdateZoneDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ZoneId?: string;
  drillPlans?: DrillPlan[];
}

export interface CreateCollarDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CollarId?: string;
  ActiveInd?: boolean;
  ApprovedInd?: boolean;
  CasingDepth?: number;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  DataSource?: string;
  Easting?: number;
  ExplorationCompany?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleType?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  NECollarCoordinateSurveyLogId?: string;
  Northing?: number;
  Organization?: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  Prospect?: string;
  Redox?: string;
  ReportIncludeInd?: boolean;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  RL?: number;
  RLCollarCoordinateSurveyLogId?: string;
  RowStatus?: number;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
}

export interface PageMetaDto {
  page: number;
  take: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface PageDto {
  data: any[][];
  meta: PageMetaDto;
}

export interface UpdateLoggingEventDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LoggingEventId?: string;
  Organization?: string;
  ActiveInd?: boolean;
  DataSource?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedOnDt?: string;
  LoggingEventRef?: string;
  LoggingEventType?: string;
  LoggingReason?: string;
  PreviousLoggingEventId?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  loggedBy?: Person;
  loggingEventType?: LoggingEventType;
  coreRecoveryRunsViaLoggingEvent?: CoreRecoveryRun[];
  coreRecoveryRunsViaOrganization?: CoreRecoveryRun[];
  coreRecoveryRunLogsViaLoggingEvent?: CoreRecoveryRunLog[];
  coreRecoveryRunLogsViaOrganization?: CoreRecoveryRunLog[];
  cycloneCleanings?: CycloneCleaning[];
  drillMethods?: DrillMethod[];
  fractureCountsViaLoggingEvent?: FractureCount[];
  fractureCountsViaOrganization?: FractureCount[];
  fractureCountLogsViaLoggingEvent?: FractureCountLog[];
  fractureCountLogsViaOrganization?: FractureCountLog[];
  geologyCombinedsViaLoggingEvent?: GeologyCombined[];
  geologyCombinedsViaOrganization?: GeologyCombined[];
  geologyCombinedLogsViaLoggingEvent?: GeologyCombinedLog[];
  geologyCombinedLogsViaOrganization?: GeologyCombinedLog[];
  magSussViaLoggingEvent?: MagSus[];
  magSussViaOrganization?: MagSus[];
  magSusLogsViaLoggingEvent?: MagSusLog[];
  magSusLogsViaOrganization?: MagSusLog[];
  metaDatasViaLoggingEvent?: MetaData[];
  metaDatasViaOrganization?: MetaData[];
  metaDataLogsViaLoggingEvent?: MetaDataLog[];
  metaDataLogsViaOrganization?: MetaDataLog[];
  rockMechanicsViaLoggingEvent?: RockMechanic[];
  rockMechanicsViaOrganization?: RockMechanic[];
  rockMechanicLogsViaLoggingEvent?: RockMechanicLog[];
  rockMechanicLogsViaOrganization?: RockMechanicLog[];
  rockQualityDesignationsViaLoggingEvent?: RockQualityDesignation[];
  rockQualityDesignationsViaOrganization?: RockQualityDesignation[];
  rockQualityDesignationLogsViaLoggingEvent?: RockQualityDesignationLog[];
  rockQualityDesignationLogsViaOrganization?: RockQualityDesignationLog[];
  shearsViaLoggingEvent?: Shear[];
  shearsViaOrganization?: Shear[];
  shearLogsViaLoggingEvent?: ShearLog[];
  shearLogsViaOrganization?: ShearLog[];
  specificGravityPtsViaLoggingEvent?: SpecificGravityPt[];
  specificGravityPtsViaOrganization?: SpecificGravityPt[];
  specificGravityPtLogsViaLoggingEvent?: SpecificGravityPtLog[];
  specificGravityPtLogsViaOrganization?: SpecificGravityPtLog[];
  structuresViaLoggingEvent?: Structure[];
  structuresViaOrganization?: Structure[];
  structureLogsViaLoggingEvent?: StructureLog[];
  structureLogsViaOrganization?: StructureLog[];
  structurePtLogsViaLoggingEvent?: StructurePtLog[];
  structurePtLogsViaOrganization?: StructurePtLog[];
  surveys?: Survey[];
  surveyLogsViaLoggingEvent?: SurveyLog[];
  surveyLogsViaOrganization?: SurveyLog[];
}

export interface UpsertCollarDto {
  rv?: string;
  CollarId?: string;
  ActiveInd?: boolean;
  ApprovedInd?: boolean;
  CasingDepth?: number;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  DataSource?: string;
  Easting?: number;
  ExplorationCompany?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleType?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  NECollarCoordinateSurveyLogId?: string;
  Northing?: number;
  Organization?: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  Prospect?: string;
  Redox?: string;
  ReportIncludeInd?: boolean;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  RL?: number;
  RLCollarCoordinateSurveyLogId?: string;
  RowStatus?: number;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
  /** Optional LoggingEvent to be upserted along with the Collar */
  LoggingEvent?: UpdateLoggingEventDto;
}

export interface UpdateCollarDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CollarId?: string;
  ActiveInd?: boolean;
  ApprovedInd?: boolean;
  CasingDepth?: number;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  DataSource?: string;
  Easting?: number;
  ExplorationCompany?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleType?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  NECollarCoordinateSurveyLogId?: string;
  Northing?: number;
  Organization?: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  Prospect?: string;
  Redox?: string;
  ReportIncludeInd?: boolean;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  RL?: number;
  RLCollarCoordinateSurveyLogId?: string;
  RowStatus?: number;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
  collar2?: Hole;
  collarType?: CollarType;
  explorationCompany?: Company;
  gr?: Grid;
  holePurpose?: HolePurpose;
  holeType?: HoleType;
  neCollarCoordinateSurveyLog?: CollarCoordinateSurveyLog;
  organization?: Hole;
  phase?: Phase;
  pit?: Pit;
  project?: Project;
  prospect?: Prospect;
  responsiblePerson?: Person;
  responsiblePerson2?: Person;
  rlCollarCoordinateSurveyLog?: CollarCoordinateSurveyLog;
  rowStatus?: RowStatus;
  section?: Section;
  subTarget?: SubTarget;
  target?: Target;
  tenement?: Tenement;
  collarCoordinateSurveyLogs?: CollarCoordinateSurveyLog[];
  coreRecoveryRuns?: CoreRecoveryRun[];
  cycloneCleaningsViaCollar?: CycloneCleaning[];
  cycloneCleaningsViaOrganization?: CycloneCleaning[];
  drillMethodsViaCollar?: DrillMethod[];
  drillMethodsViaOrganization?: DrillMethod[];
  fractureCounts?: FractureCount[];
  geologyCombineds?: GeologyCombined[];
  labDispatchs?: LabDispatch[];
  magSuss?: MagSus[];
  metaDatas?: MetaData[];
  rockMechanics?: RockMechanic[];
  rockQualityDesignations?: RockQualityDesignation[];
  samplesViaCollar?: Sample[];
  samplesViaOrganization?: Sample[];
  sampleDispatchs?: SampleDispatch[];
  sampleQcsViaCollar?: SampleQc[];
  sampleQcsViaOrganization?: SampleQc[];
  shears?: Shear[];
  specificGravityPts?: SpecificGravityPt[];
  structures?: Structure[];
  surveysViaCollar?: Survey[];
  surveysViaOrganization?: Survey[];
  validationErrors?: ValidationError[];
  xrfSamplesViaCollar?: XrfSample[];
  xrfSamplesViaOrganization?: XrfSample[];
}

export interface UpdateSectionStatusDto {
  /**
   * New RowStatus value (tinyint: 0-255)
   * @min 0
   * @max 255
   * @example 2
   */
  RowStatus?: number | null;
  /**
   * New ValidationStatus value (tinyint: 0-255)
   * @min 0
   * @max 255
   * @example 2
   */
  ValidationStatus?: number | null;
  /**
   * New ReportIncludeInd value (boolean: true,false)
   * @min 0
   * @max 255
   * @example 2
   */
  ReportIncludeInd?: boolean | null;
  /**
   * New ActiveInd value (boolean: true,false)
   * @min 0
   * @max 255
   * @example 2
   */
  ActiveInd?: boolean | null;
  /**
   * Validation error messages as JSON string
   * @example "{"field": "error message"}"
   */
  ValidationErrors?: string | null;
}

export interface CreateLoggingEventDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LoggingEventId?: string;
  Organization?: string;
  ActiveInd?: boolean;
  DataSource?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedOnDt?: string;
  LoggingEventRef?: string;
  LoggingEventType?: string;
  LoggingReason?: string;
  PreviousLoggingEventId?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface CreateCollarCoordinateSurveyLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CollarCoordinateSurveyLogId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  Easting?: number;
  Grid?: string;
  Instrument?: string;
  IsDeleted?: boolean;
  Northing?: number;
  Organization?: string;
  Priority?: number;
  RL?: number;
  RLSource?: string;
  RowStatus?: number;
  SurveyBy?: string;
  SurveyCompany?: string;
  SurveyMethod?: string;
  /** @format date-time */
  SurveyOnDt?: string;
  Validated?: boolean;
  ValidatedStatus?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateCollarCoordinateSurveyLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CollarCoordinateSurveyLogId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  Easting?: number;
  Grid?: string;
  Instrument?: string;
  IsDeleted?: boolean;
  Northing?: number;
  Organization?: string;
  Priority?: number;
  RL?: number;
  RLSource?: string;
  RowStatus?: number;
  SurveyBy?: string;
  SurveyCompany?: string;
  SurveyMethod?: string;
  /** @format date-time */
  SurveyOnDt?: string;
  Validated?: boolean;
  ValidatedStatus?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  gr?: Grid;
  instrument?: Instrument;
  organization?: Organization;
  rowStatus?: RowStatus;
  surveyCompany?: Company;
  surveyMethod?: SurveyMethod;
  collarsViaNeCollarCoordinateSurveyLog?: Collar[];
  collarsViaRlCollarCoordinateSurveyLog?: Collar[];
}

export interface CreateCollarHistoryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CollarId?: string;
  ApprovedBy?: string;
  ApprovedInd?: boolean;
  /** @format date-time */
  ApprovedOnDt?: string;
  Azimuth?: number;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CompletedOnDt?: string;
  DataSource?: string;
  Dip?: number;
  ExplorationCompany?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  JsonData?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  Organization?: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  Prospect?: string;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SurveyBy?: string;
  /** @format date-time */
  SurveyOnDt?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidatedBy?: string;
  /** @format date-time */
  ValidatedOnDt?: string;
  ValidatedStatus?: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
}

export interface CollarHistory {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CollarId: string;
  ApprovedBy?: string;
  ApprovedInd: boolean;
  /** @format date-time */
  ApprovedOnDt?: string;
  Azimuth?: number;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CompletedOnDt?: string;
  DataSource?: string;
  Dip?: number;
  ExplorationCompany?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  JsonData?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  Organization?: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  Prospect?: string;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SurveyBy?: string;
  /** @format date-time */
  SurveyOnDt?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidatedBy?: string;
  /** @format date-time */
  ValidatedOnDt?: string;
  ValidatedStatus?: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
}

export interface UpdateCollarHistoryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CollarId?: string;
  ApprovedBy?: string;
  ApprovedInd?: boolean;
  /** @format date-time */
  ApprovedOnDt?: string;
  Azimuth?: number;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CompletedOnDt?: string;
  DataSource?: string;
  Dip?: number;
  ExplorationCompany?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  JsonData?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  Organization?: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  Prospect?: string;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SurveyBy?: string;
  /** @format date-time */
  SurveyOnDt?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidatedBy?: string;
  /** @format date-time */
  ValidatedOnDt?: string;
  ValidatedStatus?: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
}

export interface CreateCommentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CommentId?: string;
  ActiveInd?: boolean;
  Comment?: string;
  EntityId?: string;
  EntityTypeId?: number;
}

export interface UpdateCommentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CommentId?: string;
  ActiveInd?: boolean;
  Comment?: string;
  EntityId?: string;
  EntityTypeId?: number;
  entityType?: EntityType;
}

export interface CreateCycloneCleaningDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CycloneCleaningId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  CycloneCleaningNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateCycloneCleaningDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CycloneCleaningId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  CycloneCleaningNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: Collar;
  rowStatus?: RowStatus;
  cycloneCleaningLogs?: CycloneCleaningLog[];
}

export interface CreateCycloneCleaningLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CycloneCleaningId?: string;
  Depth?: number;
  Organization?: string;
  Rod_Number?: number;
  ActiveInd?: boolean;
  Comments?: string;
  CycloneCleaningLogId?: string;
  DataSource?: string;
  DriLatitudeLongitudeOperator?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateCycloneCleaningLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CycloneCleaningId?: string;
  Depth?: number;
  Organization?: string;
  Rod_Number?: number;
  ActiveInd?: boolean;
  Comments?: string;
  CycloneCleaningLogId?: string;
  DataSource?: string;
  DriLatitudeLongitudeOperator?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  cycloneCleaning?: CycloneCleaning;
  driLatitudeLongitudeOperator?: Person;
  loggedBy?: Person;
  rowStatus?: RowStatus;
}

export interface CreateDrillMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillMethodId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  DrillMethodNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateDrillMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillMethodId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  DrillMethodNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: Collar;
  rowStatus?: RowStatus;
  drillMethodLogs?: DrillMethodLog[];
}

export interface CreateDrillMethodLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillMethodLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DrillCompany?: string;
  Driller1?: string;
  Driller2?: string;
  DrillMethodId?: string;
  DrillRigType?: string;
  DrillSize?: string;
  DrillType?: string;
  /** @format date-time */
  EndDt?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleType?: string;
  /** @format date-time */
  StartDt?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateDrillMethodLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillMethodLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DrillCompany?: string;
  Driller1?: string;
  Driller2?: string;
  DrillMethodId?: string;
  DrillRigType?: string;
  DrillSize?: string;
  DrillType?: string;
  /** @format date-time */
  EndDt?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleType?: string;
  /** @format date-time */
  StartDt?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  drillCompany?: Machinery;
  drillMethod?: DrillMethod;
  drillRigType?: Machinery;
  drillSize?: DrillSize;
  drillType?: DrillType;
  organization?: Organization;
  rowStatus?: RowStatus;
  sampleType?: SampleType;
}

export interface CreateHoleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  HoleId?: string;
  ActiveInd?: boolean;
  HoleStatus?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateHoleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  HoleId?: string;
  ActiveInd?: boolean;
  HoleStatus?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  holeStatus?: HoleStatus;
  organization?: Organization;
  collarsViaCollar2?: Collar[];
  collarsViaOrganization?: Collar[];
  drillPlans?: DrillPlan[];
  holeNames?: HoleName[];
}

export interface CreateHoleNameDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  HoleNameId?: string;
  ActiveInd?: boolean;
  HoleId?: string;
  HoleNm?: string;
  IsPrimary?: boolean;
  NameType?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateHoleNameDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  HoleNameId?: string;
  ActiveInd?: boolean;
  HoleId?: string;
  HoleNm?: string;
  IsPrimary?: boolean;
  NameType?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  hole?: Hole;
}

export interface CreateMetaDataDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MetaDataId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  MetaDataNm?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateMetaDataDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MetaDataId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  MetaDataNm?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  metaDataLogs?: MetaDataLog[];
}

export interface CreateMetaDataLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MetaDataLogId?: string;
  ActiveInd?: boolean;
  Casing?: string;
  CasingClass?: string;
  CasingDepth?: number;
  CasingSize?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  JsonData?: string;
  LoggingEventId?: string;
  MetaDataId?: string;
  Organization?: string;
  Priority?: number;
  Redox?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateMetaDataLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MetaDataLogId?: string;
  ActiveInd?: boolean;
  Casing?: string;
  CasingClass?: string;
  CasingDepth?: number;
  CasingSize?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  JsonData?: string;
  LoggingEventId?: string;
  MetaDataId?: string;
  Organization?: string;
  Priority?: number;
  Redox?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  casing?: Casing;
  casingClass?: CasingClass;
  casingSize?: CasingSize;
  loggingEvent?: LoggingEvent;
  metaData?: MetaData;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
}

export interface CreateRigSetupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RigSetupId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  DownHoleSurveyDriller?: string;
  DownHoleSurveyDrillerSignature?: string;
  /** @format date-time */
  DownHoleSurveyDrillerSignatureDt?: string;
  DownHoleSurveyDrillingContractor?: string;
  DownHoleSurveyRigNo?: string;
  DrillingCompany?: string;
  DrillingSignature?: string;
  /** @format date-time */
  DrillingSignatureDt?: string;
  DrillPlanId?: string;
  DrillSupervisor?: string;
  FinalGeologist?: string;
  FinalGeologistSignature?: string;
  /** @format date-time */
  FinalGeologistSignatureDt?: string;
  FinalInclination?: number;
  FinalMagAzimuth?: number;
  FinalSetupApprovedBy?: string;
  FinalSetupDrillSupervisor?: string;
  FinalSetupDrillSupervisorSignature?: string;
  /** @format date-time */
  FinalSetupDrillSupervisorSignatureDt?: string;
  FinalSetupSignature?: string;
  /** @format date-time */
  FinalSetupSignatureDt?: string;
  Organization?: string;
  PadInspectionCompletedBy?: string;
  PadInspectionSignature?: string;
  /** @format date-time */
  PadInspectionSignatureDt?: string;
  ReportIncludeInd?: boolean;
  RigAlignmentToolDip?: number;
  RigAlignmentToolMagAzi?: number;
  RowStatus?: number;
  SupersededById?: string;
  SurveyDepth?: number;
  SurveyDip?: number;
  SurveyMagAzi?: number;
  SurveyReference?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateRigSetupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RigSetupId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  DownHoleSurveyDriller?: string;
  DownHoleSurveyDrillerSignature?: string;
  /** @format date-time */
  DownHoleSurveyDrillerSignatureDt?: string;
  DownHoleSurveyDrillingContractor?: string;
  DownHoleSurveyRigNo?: string;
  DrillingCompany?: string;
  DrillingSignature?: string;
  /** @format date-time */
  DrillingSignatureDt?: string;
  DrillPlanId?: string;
  DrillSupervisor?: string;
  FinalGeologist?: string;
  FinalGeologistSignature?: string;
  /** @format date-time */
  FinalGeologistSignatureDt?: string;
  FinalInclination?: number;
  FinalMagAzimuth?: number;
  FinalSetupApprovedBy?: string;
  FinalSetupDrillSupervisor?: string;
  FinalSetupDrillSupervisorSignature?: string;
  /** @format date-time */
  FinalSetupDrillSupervisorSignatureDt?: string;
  FinalSetupSignature?: string;
  /** @format date-time */
  FinalSetupSignatureDt?: string;
  Organization?: string;
  PadInspectionCompletedBy?: string;
  PadInspectionSignature?: string;
  /** @format date-time */
  PadInspectionSignatureDt?: string;
  ReportIncludeInd?: boolean;
  RigAlignmentToolDip?: number;
  RigAlignmentToolMagAzi?: number;
  RowStatus?: number;
  SupersededById?: string;
  SurveyDepth?: number;
  SurveyDip?: number;
  SurveyMagAzi?: number;
  SurveyReference?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  downHoleSurveyDriller?: Person;
  downHoleSurveyDrillingContractor?: Company;
  downHoleSurveyRigNo?: Machinery;
  drillingCompany?: Company;
  drillPlan?: DrillPlan;
  drillSupervisor?: Person;
  finalGeologist?: Person;
  finalSetupApprovedBy?: Person;
  finalSetupDrillSupervisor?: Person;
  organization?: Organization;
  padInspectionCompletedBy?: Person;
  rowStatus?: RowStatus;
}

export interface CreateSectionVersionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  EntityId?: string;
  EntityTypeId?: number;
}

export interface SectionVersion {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  EntityId: string;
  EntityTypeId: number;
}

export interface UpdateSectionVersionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  EntityId?: string;
  EntityTypeId?: number;
}

export interface CreateSurveyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SurveyId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  /** LoggingEventId - if LoggingEvent object is provided, this is auto-populated */
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  SurveyNm?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  /** Optional LoggingEvent to be upserted along with the Survey. When provided, the LoggingEvent is created/updated first to satisfy the FK_Survey_LoggingEvent constraint. */
  LoggingEvent?: UpdateLoggingEventDto;
}

export interface UpdateSurveyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SurveyId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  SurveyNm?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  /** Optional LoggingEvent to be upserted along with the Survey */
  LoggingEvent?: UpdateLoggingEventDto;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: Collar;
  rowStatus?: RowStatus;
  surveyLogs?: SurveyLog[];
}

export interface CreateSurveyLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SurveyLogId?: string;
  ActiveInd?: boolean;
  AzimuthDeviation?: number;
  AzimuthMagnetic?: number;
  AzimuthMagneticReversed?: number;
  AzimuthUTM?: number;
  AzimuthUTMField?: number;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Deviation?: string;
  Dip?: number;
  DipDeviation?: number;
  DownHoleSurveyMethod?: string;
  Grid?: string;
  LoggingEventId?: string;
  MagneticFieldStrength?: number;
  MagneticInclination?: number;
  MagneticStatus?: string;
  Organization?: string;
  RowStatus?: number;
  SupersededById?: string;
  SurveyCompany?: string;
  /** @format date-time */
  SurveyedOnDt?: string;
  SurveyId?: string;
  SurveyInstrument?: string;
  SurveyOperator?: string;
  SurveyReliability?: string;
  Validation?: boolean;
}

export interface UpdateSurveyLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SurveyLogId?: string;
  ActiveInd?: boolean;
  AzimuthDeviation?: number;
  AzimuthMagnetic?: number;
  AzimuthMagneticReversed?: number;
  AzimuthUTM?: number;
  AzimuthUTMField?: number;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Deviation?: string;
  Dip?: number;
  DipDeviation?: number;
  DownHoleSurveyMethod?: string;
  Grid?: string;
  LoggingEventId?: string;
  MagneticFieldStrength?: number;
  MagneticInclination?: number;
  MagneticStatus?: string;
  Organization?: string;
  RowStatus?: number;
  SupersededById?: string;
  SurveyCompany?: string;
  /** @format date-time */
  SurveyedOnDt?: string;
  SurveyId?: string;
  SurveyInstrument?: string;
  SurveyOperator?: string;
  SurveyReliability?: string;
  Validation?: boolean;
  downHoleSurveyMethod?: DownHoleSurveyMethod;
  gr?: Grid;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  surveyCompany?: Company;
  survey?: Survey;
  surveyInstrument?: Instrument;
  surveyOperator?: Person;
  surveyReliability?: SurveyReliability;
}

export interface UpsertSurveyLogDto {
  /** Array of survey log records to upsert */
  surveyLogs: UpdateSurveyLogDto[];
  /** Logging event information */
  loggingEvent?: UpdateLoggingEventDto;
  /** Action to perform: Draft, Completed, Validated, or Approved */
  action: string;
}

export interface CreateValidationErrorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ValidationErrorId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  ErrorsJson?: string;
}

export interface UpdateValidationErrorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ValidationErrorId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  ErrorsJson?: string;
  collar?: Collar;
}

export interface CreateDrillPatternDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillPattern?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DrillPatternCode?: string;
  DrillPatternId?: string;
  DrillPatternType?: string;
  DrillProgram?: string;
  Organization?: string;
  Orientation?: number;
  SpacingX?: number;
  SpacingY?: number;
  Target?: string;
}

export interface UpdateDrillPatternDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillPattern?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DrillPatternCode?: string;
  DrillPatternId?: string;
  DrillPatternType?: string;
  DrillProgram?: string;
  Organization?: string;
  Orientation?: number;
  SpacingX?: number;
  SpacingY?: number;
  Target?: string;
  drillPattern2?: DrillPatternCode;
  drillPatternType?: DrillPatternType;
  drillProgram?: DrillProgram;
  organization?: Organization;
  target?: Target;
  drillPlans?: DrillPlan[];
}

export interface CreateDrillPlanDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillPlanId?: string;
  ActiveInd?: boolean;
  DataSource?: string;
  DrillPattern?: string;
  DrillPriority?: number;
  DrillType?: string;
  Grid?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleType?: string;
  InfillTarget?: string;
  ODSPriority?: number;
  Organization?: string;
  Phase?: string;
  Pit?: string;
  PlannedAzimuth?: number;
  PlannedBy?: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project?: string;
  Prospect?: string;
  QCInsertionRuleId?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SitePrep?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TWF?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaterTableDepth?: number;
  Zone?: string;
}

export interface UiDrillPlanBase {
  ReportIncludeInd?: boolean;
  ValidationStatus?: UiDrillPlanBaseValidationStatusEnum;
  ValidationErrors?: string | null;
  RowStatus?: UiDrillPlanBaseRowStatusEnum;
  SupersededById?: string;
  ActiveInd?: boolean;
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillPattern?: string;
  DataSource?: string;
  DrillPlanId?: string;
  DrillPlanStatus?: string;
  DrillPriority: number;
  DrillType?: string;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  InfillTarget?: string;
  ODSPriority: number;
  Organization: string;
  OtherHoleNm?: string;
  Phase?: string;
  Pit?: string;
  PlannedAzimuth?: number;
  PlannedBy?: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedHoleNm?: string;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  QCInsertionRuleId?: string;
  SitePrep?: string;
  SubTarget?: string;
  Target?: string;
  Tenement?: string;
  TWF?: string;
  WaterTableDepth?: number;
  Zone?: string;
}

export interface UiDrillPlan {
  ReportIncludeInd?: boolean;
  ValidationStatus?: UiDrillPlanValidationStatusEnum;
  ValidationErrors?: string | null;
  RowStatus?: UiDrillPlanRowStatusEnum;
  SupersededById?: string;
  ActiveInd?: boolean;
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillPattern?: string;
  DataSource?: string;
  DrillPlanId?: string;
  DrillPlanStatus?: string;
  DrillPriority: number;
  DrillType?: string;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  InfillTarget?: string;
  ODSPriority: number;
  Organization: string;
  OtherHoleNm?: string;
  Phase?: string;
  Pit?: string;
  PlannedAzimuth?: number;
  PlannedBy?: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedHoleNm?: string;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  QCInsertionRuleId?: string;
  SitePrep?: string;
  SubTarget?: string;
  Target?: string;
  Tenement?: string;
  TWF?: string;
  WaterTableDepth?: number;
  Zone?: string;
}

export interface TransitionStatusDto {
  /**
   * Target status to transition to
   * @maxLength 50
   * @example "Planned"
   */
  toStatus: string;
  /**
   * Reason for status change (required for exceptional statuses)
   * @maxLength 500
   * @example "Site access restricted due to weather conditions"
   */
  reason?: string;
  /**
   * Additional comments about the transition
   * @maxLength 1000
   * @example "Will resume once weather clears"
   */
  comments?: string;
  /**
   * Expected resume date (ISO 8601 format) for Suspended/Stopped status
   * @example "2026-02-15T00:00:00Z"
   */
  expectedResumeOnDt?: string;
}

export interface AvailableTransitionsDto {
  /**
   * Current status
   * @example "Draft"
   */
  currentStatus: string;
  /**
   * List of available status transitions
   * @example ["Planned","Cancelled"]
   */
  availableStatuses: string[];
  /**
   * User role making the request
   * @example "Geologist"
   */
  userRole: string;
}

export interface ReadinessCheckDto {
  /** Field being checked */
  field: string;
  /** Human-readable label for the check */
  label: string;
  /** Whether this check is required */
  required: boolean;
  /** Whether the check passed */
  passed: boolean;
}

export interface ReadinessCheckResultDto {
  /** Whether the plan is ready for transition */
  ready: boolean;
  /** List of readiness checks */
  checks: ReadinessCheckDto[];
}

export interface DrillPlanStatusHistoryBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillPlanStatusHistoryId: string;
  ActiveInd: boolean;
  Comments?: string;
  DrillPlanId: string;
  /** @format date-time */
  ExpectedResumeOnDt?: string;
  FromStatus: string;
  Reason?: string;
  ToStatus: string;
  TransitionBy: string;
  /** @format date-time */
  TransitionOnDt: string;
}

export interface CreateDrillPlanStatusHistoryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillPlanStatusHistoryId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DrillPlanId?: string;
  /** @format date-time */
  ExpectedResumeOnDt?: string;
  FromStatus?: string;
  Reason?: string;
  ToStatus?: string;
  TransitionBy?: string;
  /** @format date-time */
  TransitionOnDt?: string;
}

export interface UpdateDrillPlanStatusHistoryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillPlanStatusHistoryId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DrillPlanId?: string;
  /** @format date-time */
  ExpectedResumeOnDt?: string;
  FromStatus?: string;
  Reason?: string;
  ToStatus?: string;
  TransitionBy?: string;
  /** @format date-time */
  TransitionOnDt?: string;
  drillPlan?: DrillPlan;
  fromStatus?: DrillPlanStatus;
  toStatus?: DrillPlanStatus;
}

export interface CreateDrillProgramDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillProgram?: string;
  ActiveInd?: boolean;
  /** @format date-time */
  ActualEnd?: string;
  /** @format date-time */
  ActualStart?: string;
  Budget?: number;
  Contractor?: string;
  DataSource?: string;
  DrillProgramId?: string;
  Objectives?: string;
  Organization?: string;
  /** @format date-time */
  PlannedEnd?: string;
  /** @format date-time */
  PlannedStart?: string;
  ProgramCode?: string;
  ProgramType?: string;
  Project?: string;
  RigType?: string;
  Status?: string;
  Tenement?: string;
}

export interface UpdateDrillProgramDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  DrillProgram?: string;
  ActiveInd?: boolean;
  /** @format date-time */
  ActualEnd?: string;
  /** @format date-time */
  ActualStart?: string;
  Budget?: number;
  Contractor?: string;
  DataSource?: string;
  DrillProgramId?: string;
  Objectives?: string;
  Organization?: string;
  /** @format date-time */
  PlannedEnd?: string;
  /** @format date-time */
  PlannedStart?: string;
  ProgramCode?: string;
  ProgramType?: string;
  Project?: string;
  RigType?: string;
  Status?: string;
  Tenement?: string;
  contractor?: Company;
  organization?: Organization;
  program?: ProgramCode;
  programType?: ProgramType;
  project?: Project;
  rigType?: RigType;
  status?: DrillPlanStatus;
  tenement?: Tenement;
  drillPatterns?: DrillPattern[];
}

export interface CreateGeologyCombinedDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  GeologyCombinedId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  GeologyCombinedNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateGeologyCombinedDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  GeologyCombinedId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  GeologyCombinedNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  geologyCombinedLogs?: GeologyCombinedLog[];
}

export interface CreateGeologyCombinedLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  GeologyCombinedLogId?: string;
  AC?: string;
  ActiveInd?: boolean;
  AltAlbite?: string;
  AltBiotite?: string;
  AltCarbonate?: string;
  AltChlorite?: string;
  AltEpidote?: string;
  AltHematite?: string;
  AltLimonite?: string;
  AltMagnetite?: string;
  AltPyrite?: string;
  AltSericite?: string;
  AltSilica?: string;
  APY?: string;
  BQP?: number;
  CA?: string;
  CD?: string;
  CF?: string;
  ClastComp?: string;
  ClastDistribution?: string;
  Colour?: string;
  Comments?: string;
  COMPGRP?: string;
  COMPGRPLookup?: string;
  ContactRelation?: string;
  ContactTag?: string;
  Cp?: string;
  DepthFrom?: number;
  DepthTo?: number;
  GeologyCombinedId?: string;
  GLVC?: number;
  GLVC3TSource?: string;
  GR?: string;
  GrainSize?: string;
  IntervalLength?: number;
  JsonData?: string;
  Lithology?: string;
  LithoSuperGr?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  Mag?: string;
  MatrixComp?: string;
  MatrixCompSecondary?: string;
  Midpoint?: number;
  MinPot?: number;
  MSVN_Pct?: number;
  MSVN_Thickness_cm?: number;
  Organization?: string;
  Other?: string;
  Other_pct?: number;
  Po?: string;
  Po_MUD?: string;
  PQC?: number;
  Protolith?: string;
  Py?: string;
  PyGr?: string;
  PyMode?: string;
  PyMode1?: string;
  PyMode2?: string;
  Q?: string;
  QC?: number;
  QPC?: number;
  QT?: number;
  QuickLogInd?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SC?: string;
  SE?: string;
  SI?: string;
  Structure?: string;
  SupersededById?: string;
  Texture?: string;
  TUR?: string;
  Type_MSVN?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  Vein1_Pct?: number;
  Vein1_Thickness_cm?: number;
  Vein2_Pct?: number;
  Vein2_Thickness_cm?: number;
  Vein3_Pct?: number;
  Vein3_Thickness_cm?: number;
  Vein4_Pct?: number;
  Vein4_Thickness_cm?: number;
  Vein5_Pct?: number;
  Vein5_Thickness_cm?: number;
  Vein6_Pct?: number;
  Vein6_Thickness_cm?: number;
  VeinMin?: string;
  VeinMode?: string;
  VeinPct?: number;
  VeinText?: string;
  VG?: boolean;
  Weathering?: string;
}

export interface UpdateGeologyCombinedLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  GeologyCombinedLogId?: string;
  AC?: string;
  ActiveInd?: boolean;
  AltAlbite?: string;
  AltBiotite?: string;
  AltCarbonate?: string;
  AltChlorite?: string;
  AltEpidote?: string;
  AltHematite?: string;
  AltLimonite?: string;
  AltMagnetite?: string;
  AltPyrite?: string;
  AltSericite?: string;
  AltSilica?: string;
  APY?: string;
  BQP?: number;
  CA?: string;
  CD?: string;
  CF?: string;
  ClastComp?: string;
  ClastDistribution?: string;
  Colour?: string;
  Comments?: string;
  COMPGRP?: string;
  COMPGRPLookup?: string;
  ContactRelation?: string;
  ContactTag?: string;
  Cp?: string;
  DepthFrom?: number;
  DepthTo?: number;
  GeologyCombinedId?: string;
  GLVC?: number;
  GLVC3TSource?: string;
  GR?: string;
  GrainSize?: string;
  IntervalLength?: number;
  JsonData?: string;
  Lithology?: string;
  LithoSuperGr?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  Mag?: string;
  MatrixComp?: string;
  MatrixCompSecondary?: string;
  Midpoint?: number;
  MinPot?: number;
  MSVN_Pct?: number;
  MSVN_Thickness_cm?: number;
  Organization?: string;
  Other?: string;
  Other_pct?: number;
  Po?: string;
  Po_MUD?: string;
  PQC?: number;
  Protolith?: string;
  Py?: string;
  PyGr?: string;
  PyMode?: string;
  PyMode1?: string;
  PyMode2?: string;
  Q?: string;
  QC?: number;
  QPC?: number;
  QT?: number;
  QuickLogInd?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SC?: string;
  SE?: string;
  SI?: string;
  Structure?: string;
  SupersededById?: string;
  Texture?: string;
  TUR?: string;
  Type_MSVN?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  Vein1_Pct?: number;
  Vein1_Thickness_cm?: number;
  Vein2_Pct?: number;
  Vein2_Thickness_cm?: number;
  Vein3_Pct?: number;
  Vein3_Thickness_cm?: number;
  Vein4_Pct?: number;
  Vein4_Thickness_cm?: number;
  Vein5_Pct?: number;
  Vein5_Thickness_cm?: number;
  Vein6_Pct?: number;
  Vein6_Thickness_cm?: number;
  VeinMin?: string;
  VeinMode?: string;
  VeinPct?: number;
  VeinText?: string;
  VG?: boolean;
  Weathering?: string;
  geologyCombined?: GeologyCombined;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
}

export interface CreateShearDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ShearId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  ShearNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateShearDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ShearId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  ShearNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  shearLogs?: ShearLog[];
}

export interface CreateShearLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ShearLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  LoggingEventId?: string;
  Organization?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  ShearId?: string;
  SupersededById?: string;
  SZ_Alpha?: number;
  SZ_Alt?: string;
  SZ_Aspect?: string;
  SZ_Dip?: number;
  SZ_Strike?: number;
  SZ_Struc?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateShearLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ShearLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  LoggingEventId?: string;
  Organization?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  ShearId?: string;
  SupersededById?: string;
  SZ_Alpha?: number;
  SZ_Alt?: string;
  SZ_Aspect?: string;
  SZ_Dip?: number;
  SZ_Strike?: number;
  SZ_Struc?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  shear?: Shear;
  szAlt?: AltCode;
  szAspect?: ShearAspect;
  szStruc?: StructType;
}

export interface CreateStructureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  StructureId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  StructureNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateStructureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  StructureId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  StructureNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  structureLogs?: StructureLog[];
}

export interface CreateStructureLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ActiveInd?: boolean;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  FaultId?: string;
  IntervalLength?: number;
  KinematicIndicator?: string;
  Lineation_Delta?: number;
  Lineation_Plunge?: number;
  Lineation_Trend?: number;
  LineationType?: string;
  LoggingEventId?: string;
  MovementSense?: string;
  Organization?: string;
  Plane_Azimuth?: number;
  Plane_Dip?: number;
  Plane_Intensity?: string;
  PlaneType?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  StructureClass?: string;
  StructureId?: string;
  StructureLogId?: string;
  StructureType?: string;
  SupersededById?: string;
  Validated?: boolean;
  ValidatedBy?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  YoungingIndicator?: string;
}

export interface UpdateStructureLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ActiveInd?: boolean;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  FaultId?: string;
  IntervalLength?: number;
  KinematicIndicator?: string;
  Lineation_Delta?: number;
  Lineation_Plunge?: number;
  Lineation_Trend?: number;
  LineationType?: string;
  LoggingEventId?: string;
  MovementSense?: string;
  Organization?: string;
  Plane_Azimuth?: number;
  Plane_Dip?: number;
  Plane_Intensity?: string;
  PlaneType?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  StructureClass?: string;
  StructureId?: string;
  StructureLogId?: string;
  StructureType?: string;
  SupersededById?: string;
  Validated?: boolean;
  ValidatedBy?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  YoungingIndicator?: string;
  fault?: FaultId;
  kinematicIndicator?: KinematicIndicator;
  lineationType?: StructLineationType;
  loggingEvent?: LoggingEvent;
  movementSense?: MovementSense;
  organization?: LoggingEvent;
  planeIntensity?: Intensity;
  planeType?: StructPlaneType;
  rowStatus?: RowStatus;
  structureClass?: StructClass;
  structure?: Structure;
  structureType?: StructType;
  validatedBy?: Person;
  youngingIndicator?: YoungingIndicator;
}

export interface CreateStructurePtLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  StructurePtLogId?: string;
  ActiveInd?: boolean;
  Albite?: string;
  Alpha?: number;
  Alt1Cd?: string;
  Alt2Cd?: string;
  Azimuth?: number;
  Beta?: number;
  Biotite?: string;
  CarboNationale?: string;
  Chlorite?: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Dip_Calc?: number;
  Dip_Dir_Calc?: number;
  FacingDirection?: string;
  FractureStyle?: string;
  GLVC?: string;
  Hematite?: string;
  Intensity?: string;
  Joint_Fill_Coating?: string;
  JointApertureWidth?: number;
  JointFiLatitudeLongitudeMin?: string;
  JointRoughness?: string;
  JointShape?: string;
  Lineament_Gamma?: number;
  LineamentType?: string;
  LithCd?: string;
  LoggingEventId?: string;
  Magnetite?: string;
  Min1Cd?: string;
  Min2Cd?: string;
  OrientationQuality?: string;
  ParageneticStage?: string;
  Plunge?: number;
  Priority?: number;
  Pyrite?: string;
  Relog?: string;
  ReportIncludeInd?: boolean;
  RL_Dip?: number;
  RL_Dip_Dir?: number;
  RowStatus?: number;
  SelvedgeWidth?: number;
  Sericite?: string;
  ShearSense?: string;
  Silica?: string;
  StructurePointMethod?: string;
  StructurePointQuality?: string;
  StructureType?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  VeinTexture?: string;
  VeinWidth?: number;
  Vergence?: string;
  WaLatitudeLongitudeRockStrength?: string;
  WidthUnitCode?: string;
  Zone?: string;
  ZoneFrom?: number;
  ZoneTo?: number;
  ZoneWidth?: number;
}

export interface UpdateStructurePtLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  StructurePtLogId?: string;
  ActiveInd?: boolean;
  Albite?: string;
  Alpha?: number;
  Alt1Cd?: string;
  Alt2Cd?: string;
  Azimuth?: number;
  Beta?: number;
  Biotite?: string;
  CarboNationale?: string;
  Chlorite?: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Dip_Calc?: number;
  Dip_Dir_Calc?: number;
  FacingDirection?: string;
  FractureStyle?: string;
  GLVC?: string;
  Hematite?: string;
  Intensity?: string;
  Joint_Fill_Coating?: string;
  JointApertureWidth?: number;
  JointFiLatitudeLongitudeMin?: string;
  JointRoughness?: string;
  JointShape?: string;
  Lineament_Gamma?: number;
  LineamentType?: string;
  LithCd?: string;
  LoggingEventId?: string;
  Magnetite?: string;
  Min1Cd?: string;
  Min2Cd?: string;
  OrientationQuality?: string;
  ParageneticStage?: string;
  Plunge?: number;
  Priority?: number;
  Pyrite?: string;
  Relog?: string;
  ReportIncludeInd?: boolean;
  RL_Dip?: number;
  RL_Dip_Dir?: number;
  RowStatus?: number;
  SelvedgeWidth?: number;
  Sericite?: string;
  ShearSense?: string;
  Silica?: string;
  StructurePointMethod?: string;
  StructurePointQuality?: string;
  StructureType?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  VeinTexture?: string;
  VeinWidth?: number;
  Vergence?: string;
  WaLatitudeLongitudeRockStrength?: string;
  WidthUnitCode?: string;
  Zone?: string;
  ZoneFrom?: number;
  ZoneTo?: number;
  ZoneWidth?: number;
  albite?: Intensity;
  alt1Cd?: AltCode;
  alt2Cd?: AltCode;
  biotite?: Intensity;
  carboNationale?: Intensity;
  chlorite?: Intensity;
  facingDirection?: FacingDirection;
  fractureStyle?: FractureStyle;
  glvc?: Glvc;
  hematite?: Intensity;
  intensity?: Intensity;
  jointFillCoating?: StructFillType;
  jointFiLatitudeLongitudeMin?: MinCode;
  jointRoughness?: StructRoughness;
  jointShape?: StructShape;
  lineamentType?: LineamentType;
  lithCd?: Lithology;
  loggingEvent?: LoggingEvent;
  magnetite?: Intensity;
  min1Cd?: MinCode;
  min2Cd?: MinCode;
  organization?: LoggingEvent;
  orientationQuality?: OrientationQuality;
  parageneticStage?: ParageneticStage;
  pyrite?: Intensity;
  relog?: Relog;
  rowStatus?: RowStatus;
  sericite?: Intensity;
  shearSense?: MovementSense;
  silica?: Intensity;
  structurePointMethod?: StructPtMethod;
  structurePointQuality?: StructPtQuality;
  structureType?: StructType;
  veinTexture?: VeinTexture;
  vergence?: Vergence;
  waLatitudeLongitudeRockStrength?: StructWallRockCompetency;
  widthUnit?: Units;
  zone?: StructZone;
}

export interface CreateCoreRecoveryRunDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CoreRecoveryRunId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  CoreRecoveryRunNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateCoreRecoveryRunDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CoreRecoveryRunId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  CoreRecoveryRunNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  coreRecoveryRunLogs?: CoreRecoveryRunLog[];
}

export interface CreateCoreRecoveryRunLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CoreRecoveryRunLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  Core_Block_From?: number;
  Core_Block_Interval?: number;
  Core_Block_To?: number;
  Core_Loss_Gain_Interval?: number;
  CoreDiameter?: string;
  CoreLoss?: number;
  CoreOrientated?: boolean;
  CoreRecoveryRunId?: string;
  DataSource?: string;
  Degree_Of_Offset?: number;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  JsonData?: string;
  LenC?: number;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  Organization?: string;
  OrientationQuality?: string;
  Priority?: number;
  Recovery_Interval?: number;
  Recovery_pct?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  Solid_Recovery_Interval?: number;
  Solid_Recovery_pct?: number;
  SupersededById?: string;
  Total_Core_Recovery_Interval?: number;
  Total_Core_Recovery_pct?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateCoreRecoveryRunLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CoreRecoveryRunLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  Core_Block_From?: number;
  Core_Block_Interval?: number;
  Core_Block_To?: number;
  Core_Loss_Gain_Interval?: number;
  CoreDiameter?: string;
  CoreLoss?: number;
  CoreOrientated?: boolean;
  CoreRecoveryRunId?: string;
  DataSource?: string;
  Degree_Of_Offset?: number;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  JsonData?: string;
  LenC?: number;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  Organization?: string;
  OrientationQuality?: string;
  Priority?: number;
  Recovery_Interval?: number;
  Recovery_pct?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  Solid_Recovery_Interval?: number;
  Solid_Recovery_pct?: number;
  SupersededById?: string;
  Total_Core_Recovery_Interval?: number;
  Total_Core_Recovery_pct?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  coreDiameter?: CoreDiameter;
  coreRecoveryRun?: CoreRecoveryRun;
  loggedBy?: Person;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  orientationQuality?: OrientationQuality;
  rowStatus?: RowStatus;
}

export interface CreateFractureCountDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  FractureCountId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  FractureCountNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateFractureCountDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  FractureCountId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  FractureCountNm?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  fractureCountLogs?: FractureCountLog[];
}

export interface CreateFractureCountLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  FractureCountLogId?: string;
  ActiveInd?: boolean;
  Alignment?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Emboitement?: string;
  FractureCount?: number;
  FractureCountId?: string;
  IntervalLength?: number;
  JsonData?: string;
  LineQuality?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  Method?: string;
  Organization?: string;
  OrientationQuality?: string;
  OrientationType?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateFractureCountLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  FractureCountLogId?: string;
  ActiveInd?: boolean;
  Alignment?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Emboitement?: string;
  FractureCount?: number;
  FractureCountId?: string;
  IntervalLength?: number;
  JsonData?: string;
  LineQuality?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  Method?: string;
  Organization?: string;
  OrientationQuality?: string;
  OrientationType?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  alignment?: FractureCountAlignment;
  emboitement?: FractureCountEmboitement;
  fractureCount?: FractureCount;
  lineQuality?: FractureCountLineQuality;
  loggedBy?: Person;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  orientationQuality?: OrientationQuality;
  orientationType?: OrientationType;
  rowStatus?: RowStatus;
}

export interface CreateMagSusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MagSusId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  MagSusNm?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateMagSusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MagSusId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  MagSusNm?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  magSusLogs?: MagSusLog[];
}

export interface CreateMagSusLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MagSusLogId?: string;
  Organization?: string;
  ActiveInd?: boolean;
  Ave_Reading_SI?: number;
  CalibreCheck?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Duplicate_Reading?: number;
  HoleDiameter?: string;
  Instrument?: string;
  InstrumentFactorCode?: string;
  IntervalLength?: number;
  LoggingEventId?: string;
  MagSus_SI?: number;
  MagSusId?: string;
  Priority?: number;
  ReadBy?: string;
  /** @format date-time */
  ReadDt?: string;
  Reading1_SI?: number;
  Reading2_SI?: number;
  Reading3_SI?: number;
  Reading4_SI?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleType?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateMagSusLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  MagSusLogId?: string;
  Organization?: string;
  ActiveInd?: boolean;
  Ave_Reading_SI?: number;
  CalibreCheck?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Duplicate_Reading?: number;
  HoleDiameter?: string;
  Instrument?: string;
  InstrumentFactorCode?: string;
  IntervalLength?: number;
  LoggingEventId?: string;
  MagSus_SI?: number;
  MagSusId?: string;
  Priority?: number;
  ReadBy?: string;
  /** @format date-time */
  ReadDt?: string;
  Reading1_SI?: number;
  Reading2_SI?: number;
  Reading3_SI?: number;
  Reading4_SI?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleType?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  holeDiameter?: HoleDiameter;
  instrument?: Instrument;
  instrumentFactor?: MagSusFactor;
  loggingEvent?: LoggingEvent;
  magSus?: MagSus;
  organization?: LoggingEvent;
  readBy?: Person;
  rowStatus?: RowStatus;
  sampleType?: SampleType;
}

export interface CreateRockMechanicDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockMechanicId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RockMechanicNm?: string;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateRockMechanicDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockMechanicId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RockMechanicNm?: string;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateRockMechanicLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockMechanicLogId?: string;
  ActiveInd?: boolean;
  Alpha?: number;
  Beta?: number;
  CoreQuality?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  FiLatitudeLongitudeTexture?: string;
  FiLatitudeLongitudeThickness?: string;
  FiLatitudeLongitudeType?: string;
  Fill_Min1?: string;
  Fill_Min2?: string;
  GroundWaterIndication?: string;
  Hardness?: string;
  HighAngle_60_90?: number;
  IntactRockStrengthStrong?: string;
  IntactRockStrengthWeak?: string;
  IntervalLength?: number;
  Jn?: string;
  Jr?: string;
  JsonData?: string;
  Jw?: string;
  Lithology?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  LongestPieceLengthUnitCode?: string;
  LowAngle_0_30?: number;
  MacroRoughness?: string;
  Matrix_Interval?: number;
  MatrixType?: string;
  MicroRoughness?: string;
  ModAngle_30_60?: number;
  OJ_Count?: number;
  OpenJointSets?: string;
  Organization?: string;
  Persistence?: string;
  Priority?: number;
  QJa?: string;
  QJn?: string;
  QJr?: string;
  QJw?: string;
  QSRF?: string;
  RC_Weak_pct?: number;
  Recovery_Interval?: number;
  Recovery_pct?: number;
  ReportIncludeInd?: boolean;
  RockMassDomain?: string;
  RockMassFabric?: string;
  RockMechanicId?: string;
  RowStatus?: number;
  RQD_Deere_pct?: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  Solid_Recovery_Interval?: number;
  Solid_Recovery_pct?: number;
  Strength?: string;
  Struct_Freq_Per_Unit_Adj?: number;
  StructureAngleSet?: string;
  StructureInt?: string;
  StructureRoughness?: string;
  StructureSpacing?: string;
  StructureType?: string;
  SubSampled?: boolean;
  SupersededById?: string;
  Total_Core_Recovery_pct?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaLatitudeLongitudeContactType?: string;
  WaLatitudeLongitudeRockAltCd?: string;
  WaLatitudeLongitudeRockAltInt?: string;
  WaLatitudeLongitudeRockCompetency?: string;
  WeatheringStrong?: string;
  WeatheringWeak?: string;
}

export interface UpdateRockMechanicLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockMechanicLogId?: string;
  ActiveInd?: boolean;
  Alpha?: number;
  Beta?: number;
  CoreQuality?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  FiLatitudeLongitudeTexture?: string;
  FiLatitudeLongitudeThickness?: string;
  FiLatitudeLongitudeType?: string;
  Fill_Min1?: string;
  Fill_Min2?: string;
  GroundWaterIndication?: string;
  Hardness?: string;
  HighAngle_60_90?: number;
  IntactRockStrengthStrong?: string;
  IntactRockStrengthWeak?: string;
  IntervalLength?: number;
  Jn?: string;
  Jr?: string;
  JsonData?: string;
  Jw?: string;
  Lithology?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  LongestPieceLengthUnitCode?: string;
  LowAngle_0_30?: number;
  MacroRoughness?: string;
  Matrix_Interval?: number;
  MatrixType?: string;
  MicroRoughness?: string;
  ModAngle_30_60?: number;
  OJ_Count?: number;
  OpenJointSets?: string;
  Organization?: string;
  Persistence?: string;
  Priority?: number;
  QJa?: string;
  QJn?: string;
  QJr?: string;
  QJw?: string;
  QSRF?: string;
  RC_Weak_pct?: number;
  Recovery_Interval?: number;
  Recovery_pct?: number;
  ReportIncludeInd?: boolean;
  RockMassDomain?: string;
  RockMassFabric?: string;
  RockMechanicId?: string;
  RowStatus?: number;
  RQD_Deere_pct?: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  Solid_Recovery_Interval?: number;
  Solid_Recovery_pct?: number;
  Strength?: string;
  Struct_Freq_Per_Unit_Adj?: number;
  StructureAngleSet?: string;
  StructureInt?: string;
  StructureRoughness?: string;
  StructureSpacing?: string;
  StructureType?: string;
  SubSampled?: boolean;
  SupersededById?: string;
  Total_Core_Recovery_pct?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaLatitudeLongitudeContactType?: string;
  WaLatitudeLongitudeRockAltCd?: string;
  WaLatitudeLongitudeRockAltInt?: string;
  WaLatitudeLongitudeRockCompetency?: string;
  WeatheringStrong?: string;
  WeatheringWeak?: string;
  coreQuality?: CoreQuality;
  fiLatitudeLongitudeTexture?: StructFillTexture;
  fiLatitudeLongitudeThickness?: StructFillThickness;
  fiLatitudeLongitudeType?: StructFillType;
  fillMin1?: MinCode;
  fillMin2?: MinCode;
  groundWaterIndication?: GroundWaterIndication;
  hardness?: GeotHardness;
  intactRockStrengthStrong?: IntactRockStrength;
  jn?: GeotJn;
  jr?: GeotJr;
  jw?: GeotJw;
  lithology?: Lithology;
  loggedBy?: Person;
  loggingEvent?: LoggingEvent;
  longestPieceLengthUnit?: Units;
  macroRoughness?: GeotMacroRoughness;
  matrixType?: GeotMatrix;
  microRoughness?: GeotMicroRoughness;
  openJointSets?: OpenJointSets;
  organization?: LoggingEvent;
  persistence?: GeotPersistence;
  qJa?: GeotJa;
  qJn?: GeotJn;
  qJr?: GeotJr;
  qJw?: GeotJw;
  qsrf?: GeotSrf;
  rockMassDomain?: GeotRockMassDomain;
  rockMassFabric?: RockMassFabric;
  rockMechanic?: RockMechanic;
  rowStatus?: RowStatus;
  strength?: GeotStrength;
  structureAngleSet?: StructAngleSet;
  structureInt?: Intensity;
  structureRoughness?: StructRoughness;
  structureSpacing?: StructSpacing;
  structureType?: StructType;
  waLatitudeLongitudeContactType?: StructWallContactType;
  waLatitudeLongitudeRockAltCd?: AltCode;
  waLatitudeLongitudeRockAltInt?: Intensity;
  waLatitudeLongitudeRockCompetency?: StructWallRockCompetency;
  weatheringStrong?: Weathering;
  weatheringWeak?: Weathering;
}

export interface CreateRockQualityDesignationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockQualityDesignationId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RockQualityDesignationNm?: string;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateRockQualityDesignationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockQualityDesignationId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RockQualityDesignationNm?: string;
  RowStatus?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  rockQualityDesignationLogs?: RockQualityDesignationLog[];
}

export interface CreateRockQualityDesignationLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockQualityDesignationLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  JsonData?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  LongestPieceLengthUnitCode?: string;
  Organization?: string;
  OrientationQuality?: string;
  Priority?: number;
  Relog?: boolean;
  ReportIncludeInd?: boolean;
  RockQualityDesignationId?: string;
  RowStatus?: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  StructureCount?: number;
  SumSolidCore?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateRockQualityDesignationLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  RockQualityDesignationLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  JsonData?: string;
  LoggedBy?: string;
  /** @format date-time */
  LoggedDt?: string;
  LoggingEventId?: string;
  LongestPieceLengthUnitCode?: string;
  Organization?: string;
  OrientationQuality?: string;
  Priority?: number;
  Relog?: boolean;
  ReportIncludeInd?: boolean;
  RockQualityDesignationId?: string;
  RowStatus?: number;
  RQD_Interval?: number;
  RQD_pct?: number;
  StructureCount?: number;
  SumSolidCore?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  loggedBy?: Person;
  loggingEvent?: LoggingEvent;
  longestPieceLengthUnit?: Units;
  organization?: LoggingEvent;
  orientationQuality?: OrientationQuality;
  rockQualityDesignation?: RockQualityDesignation;
  rowStatus?: RowStatus;
}

export interface CreateSpecificGravityPtDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SpecificGravityPtId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SpecificGravityPtNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateSpecificGravityPtDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SpecificGravityPtId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  LoggingEventId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SpecificGravityPtNm?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  loggingEvent?: LoggingEvent;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  specificGravityPtLogs?: SpecificGravityPtLog[];
}

export interface CreateSpecificGravityPtLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SpecificGravityPtLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Diameter?: number;
  DiameterUnitCode?: string;
  Dried?: string;
  Length?: number;
  LengthUnitCode?: string;
  Lithology?: string;
  LoggingEventId?: string;
  MeasuredBy?: string;
  /** @format date-time */
  MeasuredDt?: string;
  Organization?: string;
  Priority?: number;
  Reading?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleType?: string;
  SGMethod?: string;
  SpecificGravityPtId?: string;
  SupersededById?: string;
  UnitCode?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  Weather?: string;
  WeightDry?: number;
  WeightUnitCode?: string;
  WeightWet?: number;
}

export interface UpdateSpecificGravityPtLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SpecificGravityPtLogId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Diameter?: number;
  DiameterUnitCode?: string;
  Dried?: string;
  Length?: number;
  LengthUnitCode?: string;
  Lithology?: string;
  LoggingEventId?: string;
  MeasuredBy?: string;
  /** @format date-time */
  MeasuredDt?: string;
  Organization?: string;
  Priority?: number;
  Reading?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleType?: string;
  SGMethod?: string;
  SpecificGravityPtId?: string;
  SupersededById?: string;
  UnitCode?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  Weather?: string;
  WeightDry?: number;
  WeightUnitCode?: string;
  WeightWet?: number;
  diameterUnit?: Units;
  dried?: SgDryMethod;
  lengthUnit?: Units;
  lithology?: Lithology;
  loggingEvent?: LoggingEvent;
  measuredBy?: Person;
  organization?: LoggingEvent;
  rowStatus?: RowStatus;
  sampleType?: SampleType;
  sgMethod?: SgMethod;
  specificGravityPt?: SpecificGravityPt;
  unit?: Units;
  weather?: Weathering;
  weightUnit?: Units;
}

export interface CreateLabDispatchDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabDispatchId?: string;
  ActiveInd?: boolean;
  AuthorizedByName?: string;
  AuthorizedBySignature?: string;
  CertificateEmail?: string;
  CertificateFax?: string;
  CertificateInd?: boolean;
  ClientCode?: string;
  CollarId?: string;
  CopyToAddressLine1?: string;
  CopyToAddressLine2?: string;
  CopyToName?: string;
  CourierName?: string;
  /** @format date-time */
  DateReceived?: string;
  /** @format date-time */
  DispatchedDt?: string;
  DispatchNumber?: string;
  DispatchStatus?: string;
  ElementsOrMethods?: string;
  EmailAddress?: string;
  EmailNotificationInd?: boolean;
  FaxNumber?: string;
  HoleNm?: string;
  InvoiceToAddressLine1?: string;
  InvoiceToAddressLine2?: string;
  InvoiceToName?: string;
  LabCode?: string;
  LabReceivedBy?: string;
  /** @format date-time */
  LabReceivedDt?: string;
  OrderNo?: string;
  Organization?: string;
  Priority?: string;
  Project?: string;
  PulpDiscardAfter90Days?: boolean;
  PulpPaidStorageAfter90Days?: boolean;
  PulpReturnAfter90Days?: boolean;
  PulpReturnInd?: boolean;
  QuoteNo?: string;
  RejectDiscardAfter90Days?: boolean;
  RejectPaidStorageAfter90Days?: boolean;
  RejectReturnAfter90Days?: boolean;
  RejectReturnInd?: boolean;
  ReportIncludeInd?: boolean;
  ReturnAddressLine1?: string;
  ReturnAddressLine2?: string;
  ReturnAddressLine3?: string;
  RowStatus?: number;
  SampleTypeDrillCore?: boolean;
  SampleTypeOther?: string;
  SampleTypePercussion?: boolean;
  SampleTypeRock?: boolean;
  SampleTypeSediment?: boolean;
  SampleTypeSoil?: boolean;
  SpecialInstructions?: string;
  SubmittedBy?: string;
  SupersededById?: string;
  TotalSampleCount?: number;
  TotalWeight?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaybillNo?: string;
  WebNotificationInd?: boolean;
  WorkorderNo?: string;
}

export interface UpdateLabDispatchDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabDispatchId?: string;
  ActiveInd?: boolean;
  AuthorizedByName?: string;
  AuthorizedBySignature?: string;
  CertificateEmail?: string;
  CertificateFax?: string;
  CertificateInd?: boolean;
  ClientCode?: string;
  CollarId?: string;
  CopyToAddressLine1?: string;
  CopyToAddressLine2?: string;
  CopyToName?: string;
  CourierName?: string;
  /** @format date-time */
  DateReceived?: string;
  /** @format date-time */
  DispatchedDt?: string;
  DispatchNumber?: string;
  DispatchStatus?: string;
  ElementsOrMethods?: string;
  EmailAddress?: string;
  EmailNotificationInd?: boolean;
  FaxNumber?: string;
  HoleNm?: string;
  InvoiceToAddressLine1?: string;
  InvoiceToAddressLine2?: string;
  InvoiceToName?: string;
  LabCode?: string;
  LabReceivedBy?: string;
  /** @format date-time */
  LabReceivedDt?: string;
  OrderNo?: string;
  Organization?: string;
  Priority?: string;
  Project?: string;
  PulpDiscardAfter90Days?: boolean;
  PulpPaidStorageAfter90Days?: boolean;
  PulpReturnAfter90Days?: boolean;
  PulpReturnInd?: boolean;
  QuoteNo?: string;
  RejectDiscardAfter90Days?: boolean;
  RejectPaidStorageAfter90Days?: boolean;
  RejectReturnAfter90Days?: boolean;
  RejectReturnInd?: boolean;
  ReportIncludeInd?: boolean;
  ReturnAddressLine1?: string;
  ReturnAddressLine2?: string;
  ReturnAddressLine3?: string;
  RowStatus?: number;
  SampleTypeDrillCore?: boolean;
  SampleTypeOther?: string;
  SampleTypePercussion?: boolean;
  SampleTypeRock?: boolean;
  SampleTypeSediment?: boolean;
  SampleTypeSoil?: boolean;
  SpecialInstructions?: string;
  SubmittedBy?: string;
  SupersededById?: string;
  TotalSampleCount?: number;
  TotalWeight?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WaybillNo?: string;
  WebNotificationInd?: boolean;
  WorkorderNo?: string;
  collar?: Collar;
  sampleDispatchs?: SampleDispatch[];
  sampleRegisters?: SampleRegister[];
}

export interface CreatePtSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  HasDuplicate?: boolean;
  LoggedBy?: string;
  MeshSize?: string;
  Organization?: string;
  OrpDepth?: number;
  OrpSTN?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleDescription?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  SiteId?: string;
  SoilHorizon?: string;
  Superseded?: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdatePtSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  HasDuplicate?: boolean;
  LoggedBy?: string;
  MeshSize?: string;
  Organization?: string;
  OrpDepth?: number;
  OrpSTN?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleDescription?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  SiteId?: string;
  SoilHorizon?: string;
  Superseded?: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  assayDispatchGroup?: AssayDispatchGroup;
  loggedBy?: Person;
  meshSize?: MeshSize;
  organization?: Organization;
  rowStatus?: RowStatus;
  sampledBy?: Person;
  sample?: SampleRegister;
  sampleType?: SampleType;
  sampleWeightUnit?: Units;
  site?: Site;
  soilHorizon?: SoilHorizon;
}

export interface CreatePtSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  DataSource?: string;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  Priority?: number;
  QCClassification?: string;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleType?: string;
  SiteId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdatePtSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  DataSource?: string;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  Priority?: number;
  QCClassification?: string;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleType?: string;
  SiteId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  assayDispatchGroup?: AssayDispatchGroup;
  loggedBy?: Person;
  organization?: Organization;
  originalSample?: SampleRegister;
  qcClassification?: QcClassification;
  rowStatus?: RowStatus;
  sampledBy?: Person;
  sample?: SampleRegister;
  sampleType?: SampleType;
  site?: Site;
}

export interface CreateSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  CollarId?: string;
  Comments?: string;
  Contamination?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DryFieldSampleWeight?: number;
  DupSpWeight?: string;
  FieldSampleWeight?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  LabSpWeight?: number;
  LoggedBy?: string;
  LogSpWeight?: number;
  Organization?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RodNo?: number;
  RowStatus?: number;
  Sample_Recovery_pct?: number;
  SampleAreaUnitCode?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Shift?: string;
  SubjectiveRecovery?: string;
  Superseded?: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WitSpWeight?: number;
}

export interface UpdateSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  CollarId?: string;
  Comments?: string;
  Contamination?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DryFieldSampleWeight?: number;
  DupSpWeight?: string;
  FieldSampleWeight?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  LabSpWeight?: number;
  LoggedBy?: string;
  LogSpWeight?: number;
  Organization?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RodNo?: number;
  RowStatus?: number;
  Sample_Recovery_pct?: number;
  SampleAreaUnitCode?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Shift?: string;
  SubjectiveRecovery?: string;
  Superseded?: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  WitSpWeight?: number;
  assayDispatchGroup?: AssayDispatchGroup;
  collar?: Collar;
  contamination?: Contamination;
  gr?: CoordinateType;
  organization?: Collar;
  rowStatus?: RowStatus;
  sampleAreaUnit?: Units;
  sampleClassification?: SampleClassification;
  sampleCondition?: SampleCondition;
  sample2?: SampleRegister;
  sampleMethod?: SampleMethod;
  sampleType?: SampleType;
  sampleWeightUnit?: Units;
  shift?: Shift;
  subjectiveRecovery?: SubjRec;
}

export interface CreateSampleDispatchDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleDispatchId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DispatchSequence?: number;
  DispatchStatus?: string;
  ElementsOrMethodCodes?: string;
  LabDispatchId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  RushInd?: boolean;
  SampleId?: string;
  SampleNm?: string;
  SampleType?: string;
  SampleWeight?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateSampleDispatchDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleDispatchId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DispatchSequence?: number;
  DispatchStatus?: string;
  ElementsOrMethodCodes?: string;
  LabDispatchId?: string;
  Organization?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  RushInd?: boolean;
  SampleId?: string;
  SampleNm?: string;
  SampleType?: string;
  SampleWeight?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  labDispatch?: LabDispatch;
}

export interface CreateSampleIndexDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  OriginId?: string;
  SampleId?: string;
  CollarSampleIndexId?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Interval?: number;
  OriginNm?: string;
  OriginType?: string;
  SampleNm?: string;
  SampleTable?: string;
  SampleType?: string;
}

export interface SampleIndex {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Organization: string;
  OriginId: string;
  SampleId: string;
  CollarSampleIndexId: string;
  DepthFrom?: number;
  DepthTo?: number;
  Interval?: number;
  OriginNm: string;
  OriginType: string;
  SampleNm: string;
  SampleTable: string;
  SampleType?: string;
}

export interface UpdateSampleIndexDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  OriginId?: string;
  SampleId?: string;
  CollarSampleIndexId?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Interval?: number;
  OriginNm?: string;
  OriginType?: string;
  SampleNm?: string;
  SampleTable?: string;
  SampleType?: string;
}

export interface CreateSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  HistoricSampleId?: string;
  Intervallength?: number;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  Priority?: number;
  QCClassification?: string;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RodNo?: number;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  HistoricSampleId?: string;
  Intervallength?: number;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  Priority?: number;
  QCClassification?: string;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RodNo?: number;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  assayDispatchGroup?: AssayDispatchGroup;
  collar?: Collar;
  historicSample?: SampleRegister;
  organization?: Collar;
  originalSample?: SampleRegister;
  qcClassification?: QcClassification;
  rowStatus?: RowStatus;
  sample?: SampleRegister;
  sampleMethod?: SampleMethod;
  sampleType?: SampleType;
  sampleWeightUnit?: Units;
}

export interface CreateSampleRegisterDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AttributeGroup?: string;
  ChkType?: string;
  DataSource?: string;
  DispatchCount?: number;
  IsLab?: boolean;
  JsonData?: string;
  /** @format date-time */
  LastDispatchedDt?: string;
  LastLabDispatchId?: string;
  MigrationPreviousNm?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleNm?: string;
  SourceTable?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateSampleRegisterDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AttributeGroup?: string;
  ChkType?: string;
  DataSource?: string;
  DispatchCount?: number;
  IsLab?: boolean;
  JsonData?: string;
  /** @format date-time */
  LastDispatchedDt?: string;
  LastLabDispatchId?: string;
  MigrationPreviousNm?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleNm?: string;
  SourceTable?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  lastLabDispatch?: LabDispatch;
  rowStatus?: RowStatus;
  assays?: Assay[];
  ptSamples?: PtSample[];
  ptSampleQcsViaOriginalSample?: PtSampleQc[];
  ptSampleQcsViaSample?: PtSampleQc[];
  samples?: Sample[];
  sampleQcsViaHistoricSample?: SampleQc[];
  sampleQcsViaOriginalSample?: SampleQc[];
  sampleQcsViaSample?: SampleQc[];
  standardSampleQcsViaHistoricSample?: StandardSampleQc[];
  standardSampleQcsViaOrganization?: StandardSampleQc[];
  standardSampleQcsViaOriginalSample?: StandardSampleQc[];
  standardSampleQcsViaSample?: StandardSampleQc[];
  xrfHeaders?: XrfHeader[];
  xrfSamples?: XrfSample[];
  xrfSampleQcsViaOriginalSample?: XrfSampleQc[];
  xrfSampleQcsViaSample?: XrfSampleQc[];
}

export interface CreateStandardSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  HasDuplicate?: boolean;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  StandardId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateStandardSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  Comments?: string;
  DataSource?: string;
  Depth?: number;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  HasDuplicate?: boolean;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  StandardId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  assayDispatchGroup?: AssayDispatchGroup;
  entityType?: EntityType;
  organization?: Organization;
  sampleType?: SampleType;
  standard?: QcReference;
}

export interface CreateStandardSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  HistoricSampleId?: string;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  QCClassification?: string;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  /** @format date-time */
  SampledDt?: string;
  StandardId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateStandardSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  AssayDispatchGroup?: string;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  HistoricSampleId?: string;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  QCClassification?: string;
  QuartzFlush?: boolean;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  /** @format date-time */
  SampledDt?: string;
  StandardId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  assayDispatchGroup?: AssayDispatchGroup;
  historicSample?: SampleRegister;
  loggedBy?: Person;
  organization?: SampleRegister;
  originalSample?: SampleRegister;
  qcClassification?: QcClassification;
  rowStatus?: RowStatus;
  sample?: SampleRegister;
  standard?: QcReference;
}

export interface CreateXrfSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleRecovery_Pct?: number;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Superseded?: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateXrfSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  Comments?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleRecovery_Pct?: number;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Superseded?: boolean;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  collar?: Collar;
  gr?: CoordinateType;
  loggedBy?: Person;
  organization?: Collar;
  rowStatus?: RowStatus;
  sampleClassification?: SampleClassification;
  sampleCondition?: SampleCondition;
  sampledBy?: Person;
  sample?: SampleRegister;
  sampleMethod?: SampleMethod;
  sampleType?: SampleType;
  sampleWeightUnit?: Units;
}

export interface CreateXrfSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  Priority?: number;
  QCClassification?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleType?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateXrfSampleQcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  CollarId?: string;
  DataSource?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  LoggedBy?: string;
  Organization?: string;
  OriginalSampleId?: string;
  Priority?: number;
  QCClassification?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleMethod?: string;
  SampleType?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  loggedBy?: Person;
  organization?: Organization;
  originalSample?: SampleRegister;
  qcClassification?: QcClassification;
  rowStatus?: RowStatus;
  sampledBy?: Person;
  sample?: SampleRegister;
  sampleMethod?: SampleMethod;
  sampleType?: SampleType;
}

export interface CreateXrfStandardSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  HasDuplicate?: boolean;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  /** @format date-time */
  SampledDt?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  StandardId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateXrfStandardSampleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  SampleId?: string;
  ActiveInd?: boolean;
  Comments?: string;
  DataSource?: string;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  HasDuplicate?: boolean;
  JsonData?: string;
  LoggedBy?: string;
  Organization?: string;
  Priority?: number;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  /** @format date-time */
  SampledDt?: string;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  StandardId?: string;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  entityType?: EntityType;
  organization?: Organization;
  sampleType?: SampleType;
  standard?: QcReference;
}

export interface AllSamples {
  ReportIncludeInd?: boolean;
  ValidationStatus?: AllSamplesValidationStatusEnum;
  ValidationErrors?: string | null;
  RowStatus?: AllSamplesRowStatusEnum;
  SupersededById?: string;
  ActiveInd?: boolean;
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  uiAllSamplesId: string;
  SampleNm: string;
  SampleId: string;
  CollarId: string;
  Organization: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  RodNo?: number;
  SampleType?: string;
  Priority?: number;
  SampleMethod?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  Sample_Recovery_pct?: number;
  SubjectiveRecovery?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  DryFieldSampleWeight?: number;
  FieldSampleWeight?: number;
  LabSpWeight?: number;
  LogSpWeight?: number;
  WitSpWeight?: number;
  SampleAreaUnitCode?: string;
  Contamination?: string;
  Superseded?: boolean;
  /** @format date-time */
  SampledDt?: string;
  SampledBy?: string;
  HasDuplicate?: boolean;
  Grid?: string;
  Shift?: string;
  LoggedBy?: string;
  Comments?: string;
  DupSpWeight?: string;
  QuartzFlush?: boolean;
  AssayDispatchGroup?: string;
  StandardId?: string;
  EntityId?: string;
  Entity2Id?: string;
  EntityTypeId: number;
  SampleRecovery_Pct?: number;
  OriginalSampleId?: string;
  OriginalSampleNm?: string;
  ChkType?: string;
  SourceTable?: string;
  IsLab: boolean;
  SampleRegisterRowStatus: number;
}

export interface UpdateAllSamplesDto {
  ReportIncludeInd?: boolean;
  ValidationStatus?: UpdateAllSamplesDtoValidationStatusEnum;
  ValidationErrors?: string | null;
  RowStatus?: UpdateAllSamplesDtoRowStatusEnum;
  SupersededById?: string;
  ActiveInd?: boolean;
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  uiAllSamplesId?: string;
  SampleNm?: string;
  SampleId?: string;
  CollarId?: string;
  Organization?: string;
  DepthFrom?: number;
  DepthTo?: number;
  IntervalLength?: number;
  RodNo?: number;
  SampleType?: string;
  Priority?: number;
  SampleMethod?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  Sample_Recovery_pct?: number;
  SubjectiveRecovery?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  DryFieldSampleWeight?: number;
  FieldSampleWeight?: number;
  LabSpWeight?: number;
  LogSpWeight?: number;
  WitSpWeight?: number;
  SampleAreaUnitCode?: string;
  Contamination?: string;
  Superseded?: boolean;
  /** @format date-time */
  SampledDt?: string;
  SampledBy?: string;
  HasDuplicate?: boolean;
  Grid?: string;
  Shift?: string;
  LoggedBy?: string;
  Comments?: string;
  DupSpWeight?: string;
  QuartzFlush?: boolean;
  AssayDispatchGroup?: string;
  StandardId?: string;
  EntityId?: string;
  Entity2Id?: string;
  EntityTypeId?: number;
  SampleRecovery_Pct?: number;
  OriginalSampleId?: string;
  OriginalSampleNm?: string;
  ChkType?: string;
  SourceTable?: string;
  IsLab?: boolean;
  SampleRegisterRowStatus?: number;
  AllSamplesId?: string;
  CompletedBy?: string;
  /** @format date-time */
  CompletedOnDt?: string;
  ValidatedBy?: string;
  /** @format date-time */
  ValidatedOnDt?: string;
  ApprovedBy?: string;
  /** @format date-time */
  ApprovedOnDt?: string;
}

export interface NotificationResponseDto {
  /**
   * Unique identifier for the notification
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  notificationId: string;
  /**
   * Notification title
   * @example "Tom replied to you"
   */
  title: string;
  /**
   * Notification message content
   * @example "Your message has been replied to."
   */
  message: string;
  /**
   * Avatar URL for the notification sender
   * @example "https://avatar.vercel.sh/1"
   */
  avatar: string;
  /**
   * Whether the notification has been read
   * @example false
   */
  isRead: boolean;
  /**
   * Formatted date string (e.g., "3 hours ago", "just now", "2024-10-10")
   * @example "just now"
   */
  date: string;
  /**
   * Notification type/category
   * @example "comment"
   */
  type?: string;
  /**
   * Related entity ID
   * @example "550e8400-e29b-41d4-a716-446655440002"
   */
  relatedEntityId?: string;
  /**
   * Related entity type
   * @example "DrillPlan"
   */
  relatedEntityType?: string;
}

export interface Notification {
  /**
   * Unique identifier for the notification
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  notificationId: string;
  /**
   * Notification title
   * @example "Tom replied to you"
   */
  title: string;
  /**
   * Notification message content
   * @example "Your message has been replied to."
   */
  message: string;
  /**
   * Avatar URL for the notification sender
   * @example "https://avatar.vercel.sh/1"
   */
  avatar?: string | null;
  /**
   * Whether the notification has been read
   * @default false
   * @example false
   */
  isRead: boolean;
  /**
   * User ID to whom the notification belongs
   * @example "550e8400-e29b-41d4-a716-446655440001"
   */
  userId?: string | null;
  /**
   * Notification type/category
   * @example "comment"
   */
  type?: string | null;
  /**
   * Related entity ID (e.g., drill hole, sample)
   * @example "550e8400-e29b-41d4-a716-446655440002"
   */
  relatedEntityId?: string | null;
  /**
   * Related entity type
   * @example "DrillPlan"
   */
  relatedEntityType?: string | null;
  /**
   * Creation timestamp
   * @format date-time
   * @example "2026-02-04T15:30:00.000Z"
   */
  createdAt: string;
  /**
   * Last update timestamp
   * @format date-time
   * @example "2026-02-04T15:30:00.000Z"
   */
  updatedAt: string;
}

export interface CreateNotificationDto {
  /**
   * Notification title
   * @maxLength 255
   * @example "Tom replied to you"
   */
  title: string;
  /**
   * Notification message content
   * @maxLength 1000
   * @example "Your message has been replied to."
   */
  message: string;
  /**
   * Avatar URL for the notification sender
   * @maxLength 500
   * @example "https://avatar.vercel.sh/1"
   */
  avatar?: string;
  /**
   * Whether the notification has been read
   * @default false
   * @example false
   */
  isRead?: boolean;
  /**
   * User ID to whom the notification belongs
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440001"
   */
  userId?: string;
  /**
   * Notification type/category
   * @maxLength 50
   * @example "comment"
   */
  type?: string;
  /**
   * Related entity ID (e.g., drill hole, sample)
   * @maxLength 255
   * @example "550e8400-e29b-41d4-a716-446655440002"
   */
  relatedEntityId?: string;
  /**
   * Related entity type
   * @maxLength 100
   * @example "DrillPlan"
   */
  relatedEntityType?: string;
}

export interface UpdateNotificationDto {
  /**
   * Notification title
   * @maxLength 255
   * @example "Tom replied to you"
   */
  title?: string;
  /**
   * Notification message content
   * @maxLength 1000
   * @example "Your message has been replied to."
   */
  message?: string;
  /**
   * Avatar URL for the notification sender
   * @maxLength 500
   * @example "https://avatar.vercel.sh/1"
   */
  avatar?: string;
  /**
   * Whether the notification has been read
   * @default false
   * @example false
   */
  isRead?: boolean;
  /**
   * User ID to whom the notification belongs
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440001"
   */
  userId?: string;
  /**
   * Notification type/category
   * @maxLength 50
   * @example "comment"
   */
  type?: string;
  /**
   * Related entity ID (e.g., drill hole, sample)
   * @maxLength 255
   * @example "550e8400-e29b-41d4-a716-446655440002"
   */
  relatedEntityId?: string;
  /**
   * Related entity type
   * @maxLength 100
   * @example "DrillPlan"
   */
  relatedEntityType?: string;
}

export interface DexieChangeDto {
  /**
   * Change type: 1=CREATE, 2=UPDATE, 3=DELETE
   * @example 2
   */
  type: DexieChangeDtoTypeEnum;
  /**
   * Table name (Dexie format: schema_tableName)
   * @minLength 1
   * @example "DrillHole_Collar"
   */
  table: string;
  /**
   * Primary key value
   * @example "COL-123-456"
   */
  key: string;
  /** Full object for CREATE/UPDATE */
  obj?: object;
  /** Only modified fields for UPDATE */
  mods?: object;
  /** Previous state for UPDATE */
  oldObj?: object;
}

export interface SyncContextDto {
  /**
   * Selected drill program IDs for offline sync
   * @example ["PROG-001","PROG-002"]
   */
  selectedProgramIds: string[];
  /**
   * Selected collar IDs for offline sync
   * @example ["COL-123-456","COL-789-012"]
   */
  selectedCollarIds: string[];
}

export interface SyncRequestDto {
  /** Client changes to apply on server */
  clientChanges: DexieChangeDto[];
  /**
   * Last revision ID received from server (null for first sync)
   * @example "12345"
   */
  lastRevision: string | null;
  /** Sync context defining what data to sync */
  syncContext: SyncContextDto;
}

export interface ConflictInfoDto {
  /**
   * Table name
   * @example "collars"
   */
  table: string;
  /**
   * Record key
   * @example "COL-123-456"
   */
  key: string;
  /**
   * Client rowversion
   * @example "0x0000000000AB12CD"
   */
  clientVersion: string;
  /**
   * Server rowversion
   * @example "0x0000000000AB34EF"
   */
  serverVersion: string;
  /** Human-readable conflict reason */
  reason: string;
  /** Server data */
  serverData?: object;
}

export interface SyncResponseDto {
  /** Server changes to apply on client */
  changes: object[];
  /**
   * Current revision ID (for next sync)
   * @example "12346"
   */
  currentRevision: string;
  /**
   * Whether this is a partial response (more data available)
   * @example false
   */
  partial: boolean;
  /** Conflicts detected */
  conflicts?: ConflictInfoDto[];
  /** Optional message */
  message?: string;
}

export interface TableSyncItemDto {
  /**
   * Table name in format Schema_TableName (e.g., DrillHole_Collar)
   * @example "DrillHole_Collar"
   */
  tableName: string;
  /**
   * Last known rowversion in base64 format. Use empty string, "0", or omit to get all active records.
   * @example "AAAAAAAAB9A="
   */
  rv?: string;
}

export interface SyncRvRequestDto {
  /**
   * Array of tables to sync with their last known rowversions
   * @example [{"tableName":"DrillHole_Collar","rv":"AAAAAAAAB9A="},{"tableName":"Geology_GeologyCombinedLog","rv":"AAAAAAAACDE="}]
   */
  tables: TableSyncItemDto[];
}

export interface TableSyncResultDto {
  /**
   * Table name in format Schema_TableName
   * @example "DrillHole_Collar"
   */
  tableName: string;
  /**
   * Number of records returned
   * @example 15
   */
  count: number;
  /** Array of updated records */
  records: object[];
  /** Error message if table sync failed */
  error?: string;
}

export interface SyncRvResponseDto {
  /** Sync results for each table */
  results: TableSyncResultDto[];
  /**
   * Total number of records across all tables
   * @example 42
   */
  totalRecords: number;
  /**
   * Timestamp of sync operation
   * @example "2026-02-11T00:00:00.000Z"
   */
  timestamp: string;
}

export interface CreateAltCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AltCodeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateAltCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AltCodeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ptGeologyLogs?: PtGeologyLog[];
  rockMechanicLogs?: RockMechanicLog[];
  shearLogs?: ShearLog[];
  structurePtLogsViaAlt1Cd?: StructurePtLog[];
  structurePtLogsViaAlt2Cd?: StructurePtLog[];
}

export interface CreateAltIntDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AltIntId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface AltInt {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AltIntId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateAltIntDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AltIntId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateAltStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AltStyleId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateAltStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AltStyleId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ptGeologyLogs?: PtGeologyLog[];
}

export interface CreateApprovalStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  ApprovalStatusId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ApprovalStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: number;
  ActiveInd: boolean;
  ApprovalStatusId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateApprovalStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  ApprovalStatusId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateAssayClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AssayClassificationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateAssayClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AssayClassificationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  assays?: Assay[];
}

export interface CreateAssayDispatchGroupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AssayDispatchGroupId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateAssayDispatchGroupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AssayDispatchGroupId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ptSamples?: PtSample[];
  ptSampleQcs?: PtSampleQc[];
  samples?: Sample[];
  sampleQcs?: SampleQc[];
  standardSamples?: StandardSample[];
  standardSampleQcs?: StandardSampleQc[];
}

export interface CreateAutoAssayActionTypesDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  AutoAssayActionTypesId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface AutoAssayActionTypes {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: number;
  ActiveInd: boolean;
  AutoAssayActionTypesId: string;
  Description?: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateAutoAssayActionTypesDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  AutoAssayActionTypesId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateAutoAssayImportRuleTypesDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AutoAssayImportRuleTypesId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface AutoAssayImportRuleTypes {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AutoAssayImportRuleTypesId: string;
  Description?: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateAutoAssayImportRuleTypesDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AutoAssayImportRuleTypesId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateAutoAssayQaqcTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AutoAssayQAQCTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface AutoAssayQaqcType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  AutoAssayQAQCTypeId: string;
  Description?: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateAutoAssayQaqcTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AutoAssayQAQCTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateBackfillDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  BackfillId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface Backfill {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  BackfillId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateBackfillDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  BackfillId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateBitTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  BitTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface BitType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  BitTypeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateBitTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  BitTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateCasingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CasingId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCasingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CasingId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  metaDataLogs?: MetaDataLog[];
}

export interface CreateCasingClassDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CasingClassId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCasingClassDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CasingClassId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  metaDataLogs?: MetaDataLog[];
}

export interface CreateCasingSizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Casing_Diameter?: number;
  Casing_Diameter_UnitCode?: string;
  CasingSizeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCasingSizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Casing_Diameter?: number;
  Casing_Diameter_UnitCode?: string;
  CasingSizeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  casingDiameterUnit?: Units;
  metaDataLogs?: MetaDataLog[];
}

export interface CreateClastCompDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ClastCompId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ClastComp {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ClastCompId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateClastCompDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ClastCompId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateClastDistributionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ClastDistributionId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ClastDistribution {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ClastDistributionId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateClastDistributionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ClastDistributionId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateCodingSystemDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CodingSystemId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCodingSystemDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CodingSystemId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  lithologys?: Lithology[];
}

export interface CreateCollarTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CollarTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCollarTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CollarTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  collars?: Collar[];
}

export interface CreateColourCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ColourCodeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateColourCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ColourCodeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ptGeologyLogsViaLithColour_1?: PtGeologyLog[];
  ptGeologyLogsViaLithColour_2?: PtGeologyLog[];
}

export interface CreateColourToneDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ColourToneId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateColourToneDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ColourToneId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ptGeologyLogs?: PtGeologyLog[];
}

export interface CreateCompanyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CompanyId?: string;
  CompanyType?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCompanyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CompanyId?: string;
  CompanyType?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  companyType?: CompanyType;
  collars?: Collar[];
  collarCoordinateSurveyLogs?: CollarCoordinateSurveyLog[];
  drillPrograms?: DrillProgram[];
  machinerys?: Machinery[];
  persons?: Person[];
  rigSetupsViaDownHoleSurveyDrillingContractor?: RigSetup[];
  rigSetupsViaDrillingCompany?: RigSetup[];
  sites?: Site[];
  siteCoordinates?: SiteCoordinate[];
  surveyLogs?: SurveyLog[];
  tenements?: Tenement[];
}

export interface CreateCompanyTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CompanyTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCompanyTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CompanyTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  companys?: Company[];
}

export interface CreateCompgrpDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  COMPGRPId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface Compgrp {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  COMPGRPId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateCompgrpDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  COMPGRPId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateConsignmentDepotDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ConsignmentDepotId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ConsignmentDepot {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ConsignmentDepotId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateConsignmentDepotDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ConsignmentDepotId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateContactRelationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContactRelationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ContactRelation {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ContactRelationId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateContactRelationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContactRelationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateContaminationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContaminationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateContaminationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContaminationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  samples?: Sample[];
}

export interface CreateContractActivityLogStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContractActivityLogStatusId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ContractActivityLogStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ContractActivityLogStatusId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateContractActivityLogStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContractActivityLogStatusId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateContractItemClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContractItemClassificationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ContractItemClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ContractItemClassificationId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateContractItemClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContractItemClassificationId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateContractTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContractTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface ContractType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  ContractTypeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateContractTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  ContractTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateCoordinateTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoordinateTypeId?: string;
  DatumCode?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  ProjectionCode?: string;
  SortOrder?: number;
}

export interface UpdateCoordinateTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoordinateTypeId?: string;
  DatumCode?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  ProjectionCode?: string;
  SortOrder?: number;
  samples?: Sample[];
  xrfSamples?: XrfSample[];
}

export interface CreateCoreDiameterDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoreDiameterId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCoreDiameterDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoreDiameterId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  coreRecoveryRunLogs?: CoreRecoveryRunLog[];
}

export interface CreateCoreQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoreQualityId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCoreQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoreQualityId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateCostCodeReportTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CostCd?: string;
  ReportingType?: string;
  ActiveInd?: boolean;
  CostCodeReportTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCostCodeReportTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  CostCd?: string;
  ReportingType?: string;
  ActiveInd?: boolean;
  CostCodeReportTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  costCd?: CostCodes;
  reportingType?: ReportingType;
}

export interface CreateCostCodesDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CostCodesId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateCostCodesDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CostCodesId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  costCodeReportTypes?: CostCodeReportType[];
  tenements?: Tenement[];
}

export interface CreateCountryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CountryId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  Region?: string;
  SortOrder?: number;
}

export interface Country {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CountryId: string;
  Description: string;
  IsDefaultInd: boolean;
  Region: string;
  SortOrder: number;
  region: Region;
}

export interface Region {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  RegionId: string;
  SortOrder: number;
  countrys: Country[];
}

export interface UpdateCountryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CountryId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  Region?: string;
  SortOrder?: number;
  region?: Region;
}

export interface CreateCurrencyCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CurrencyCodeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CurrencyCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CurrencyCodeId: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateCurrencyCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CurrencyCodeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateDepartmentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  DepartmentId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateDepartmentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  DepartmentId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  reportingTypes?: ReportingType[];
}

export interface CreateDispatchPrefixDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DispatchPrefixId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface DispatchPrefix {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DispatchPrefixId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateDispatchPrefixDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DispatchPrefixId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateDispatchPulpStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DispatchPulpStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface DispatchPulpStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DispatchPulpStatusId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateDispatchPulpStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DispatchPulpStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateDispatchStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DispatchStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface DispatchStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DispatchStatusId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateDispatchStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DispatchStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateDomainCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DomainCodeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface DomainCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  DomainCodeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateDomainCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DomainCodeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateDownHoleSurveyMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DownHoleSurveyMethodId?: string;
  IsDefaultInd?: boolean;
  Priority?: number;
  SortOrder?: number;
}

export interface UpdateDownHoleSurveyMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DownHoleSurveyMethodId?: string;
  IsDefaultInd?: boolean;
  Priority?: number;
  SortOrder?: number;
  surveyLogs?: SurveyLog[];
}

export interface CreateDrillPatternCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillPatternCodeId?: string;
  ExampleFormat?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TypicalPatternType?: string;
  TypicalSpacing_m?: number;
}

export interface UpdateDrillPatternCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillPatternCodeId?: string;
  ExampleFormat?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TypicalPatternType?: string;
  TypicalSpacing_m?: number;
  drillPatterns?: DrillPattern[];
}

export interface CreateDrillPatternTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillPatternTypeId?: string;
  GeometryType?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateDrillPatternTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillPatternTypeId?: string;
  GeometryType?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  drillPatterns?: DrillPattern[];
}

export interface CreateDrillPlanStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillPlanStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateDrillPlanStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillPlanStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  drillPlanStatusHistorysViaFromStatus?: DrillPlanStatusHistory[];
  drillPlanStatusHistorysViaToStatus?: DrillPlanStatusHistory[];
  drillPrograms?: DrillProgram[];
}

export interface CreateDrillSizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillSizeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateDrillSizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillSizeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  drillMethodLogs?: DrillMethodLog[];
}

export interface CreateDrillTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateDrillTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  DrillTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  drillMethodLogs?: DrillMethodLog[];
  drillPlans?: DrillPlan[];
}

export interface CreateEntityTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  Description?: string;
  EntityTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateEntityTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  Description?: string;
  EntityTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  auditLogs?: AuditLog[];
  comments?: Comment[];
  standardSamples?: StandardSample[];
  xrfStandardSamples?: XrfStandardSample[];
}

export interface CreateEventCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  EventCodeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface EventCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  EventCodeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateEventCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  EventCodeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateFacingDirectionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FacingDirectionId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateFacingDirectionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FacingDirectionId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateFailureTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FailureTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface FailureType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  FailureTypeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateFailureTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FailureTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateFaultIdDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FaultIdId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateFaultIdDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FaultIdId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  structureLogs?: StructureLog[];
}

export interface CreateFractureCountAlignmentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureCountAlignmentId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateFractureCountAlignmentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureCountAlignmentId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  fractureCountLogs?: FractureCountLog[];
}

export interface CreateFractureCountEmboitementDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureCountEmboitementId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateFractureCountEmboitementDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureCountEmboitementId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  fractureCountLogs?: FractureCountLog[];
}

export interface CreateFractureCountLineQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureCountLineQualityId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateFractureCountLineQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureCountLineQualityId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  fractureCountLogs?: FractureCountLog[];
}

export interface CreateFractureStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureStyleId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateFractureStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  FractureStyleId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateGeomorphologyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeomorphologyId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface Geomorphology {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeomorphologyId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGeomorphologyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeomorphologyId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGeotFfRatingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotFFRatingId?: string;
  Interval?: number;
  IsDefaultInd?: boolean;
  Set1?: number;
  Set2?: number;
  Set3?: number;
  SortOrder?: number;
}

export interface GeotFfRating {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotFFRatingId: string;
  Interval: number;
  IsDefaultInd: boolean;
  Set1: number;
  Set2: number;
  Set3: number;
  SortOrder: number;
}

export interface UpdateGeotFfRatingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotFFRatingId?: string;
  Interval?: number;
  IsDefaultInd?: boolean;
  Set1?: number;
  Set2?: number;
  Set3?: number;
  SortOrder?: number;
}

export interface CreateGeotHardnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotHardnessId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGeotHardnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotHardnessId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotIrsRatingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotIRSRatingId?: string;
  IRS_Rating?: number;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface GeotIrsRating {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotIRSRatingId: string;
  IRS_Rating: number;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGeotIrsRatingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotIRSRatingId?: string;
  IRS_Rating?: number;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGeotJaDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotJaId?: string;
  IsDefaultInd?: boolean;
  Ja_Rating?: number;
  NoWaLatitudeLongitudeContact?: boolean;
  SomeWaLatitudeLongitudeContact?: boolean;
  SortOrder?: number;
  WaLatitudeLongitudeContact?: boolean;
}

export interface UpdateGeotJaDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotJaId?: string;
  IsDefaultInd?: boolean;
  Ja_Rating?: number;
  NoWaLatitudeLongitudeContact?: boolean;
  SomeWaLatitudeLongitudeContact?: boolean;
  SortOrder?: number;
  WaLatitudeLongitudeContact?: boolean;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotJnDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotJnId?: string;
  IsDefaultInd?: boolean;
  Jn_Rating?: number;
  SortOrder?: number;
}

export interface UpdateGeotJnDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotJnId?: string;
  IsDefaultInd?: boolean;
  Jn_Rating?: number;
  SortOrder?: number;
  rockMechanicLogsViaJn?: RockMechanicLog[];
  rockMechanicLogsViaQJn?: RockMechanicLog[];
}

export interface CreateGeotJrDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  GeotJrId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGeotJrDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  GeotJrId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogsViaJr?: RockMechanicLog[];
  rockMechanicLogsViaQJr?: RockMechanicLog[];
}

export interface CreateGeotJwDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotJwId?: string;
  IsDefaultInd?: boolean;
  Jw_Rating?: number;
  SortOrder?: number;
}

export interface UpdateGeotJwDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotJwId?: string;
  IsDefaultInd?: boolean;
  Jw_Rating?: number;
  SortOrder?: number;
  rockMechanicLogsViaJw?: RockMechanicLog[];
  rockMechanicLogsViaQJw?: RockMechanicLog[];
}

export interface CreateGeotMacroRoughnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotMacroRoughnessId?: string;
  IsDefaultInd?: boolean;
  Jr_Rating?: number;
  SortOrder?: number;
}

export interface UpdateGeotMacroRoughnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotMacroRoughnessId?: string;
  IsDefaultInd?: boolean;
  Jr_Rating?: number;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotMatrixDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  GeotMatrixId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGeotMatrixDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  GeotMatrixId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotMicroRoughnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotMicroRoughnessId?: string;
  IsDefaultInd?: boolean;
  Jr_Rating?: number;
  JrRatingDry?: number;
  SortOrder?: number;
}

export interface UpdateGeotMicroRoughnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotMicroRoughnessId?: string;
  IsDefaultInd?: boolean;
  Jr_Rating?: number;
  JrRatingDry?: number;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotPersistenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  GeotPersistenceId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGeotPersistenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  GeotPersistenceId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotRockMassDomainDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockMassDomainId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGeotRockMassDomainDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockMassDomainId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotRockStrengthFailureModeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockStrengthFailureModeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface GeotRockStrengthFailureMode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotRockStrengthFailureModeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGeotRockStrengthFailureModeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockStrengthFailureModeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGeotRockStrengthPostTestConditionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockStrengthPostTestConditionId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface GeotRockStrengthPostTestCondition {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotRockStrengthPostTestConditionId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGeotRockStrengthPostTestConditionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockStrengthPostTestConditionId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGeotRockSupportDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockSupportId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface GeotRockSupport {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotRockSupportId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGeotRockSupportDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotRockSupportId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGeotSrfDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotSRFId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SRF_Rating?: number;
  StressGT200?: boolean;
  StressLT001?: boolean;
}

export interface UpdateGeotSrfDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotSRFId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SRF_Rating?: number;
  StressGT200?: boolean;
  StressLT001?: boolean;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotStrengthDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotStrengthId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGeotStrengthDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotStrengthId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGeotStrengthFailureModeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotStrengthFailureModeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface GeotStrengthFailureMode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotStrengthFailureModeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGeotStrengthFailureModeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotStrengthFailureModeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGeotStrengthTestTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotStrengthTestTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface GeotStrengthTestType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GeotStrengthTestTypeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGeotStrengthTestTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GeotStrengthTestTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGlvcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GLVCId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGlvcDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GLVCId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateGlvc3TSourceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GLVC3TSourceId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface Glvc3TSource {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GLVC3TSourceId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGlvc3TSourceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GLVC3TSourceId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateGridDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Datum?: string;
  Description?: string;
  EPSG?: number;
  GridId?: string;
  IsDefaultInd?: boolean;
  IsProjected?: boolean;
  Proj4Text?: string;
  Projection?: string;
  SortOrder?: number;
  SRID?: number;
  Units?: string;
}

export interface UpdateGridDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Datum?: string;
  Description?: string;
  EPSG?: number;
  GridId?: string;
  IsDefaultInd?: boolean;
  IsProjected?: boolean;
  Proj4Text?: string;
  Projection?: string;
  SortOrder?: number;
  SRID?: number;
  Units?: string;
  collars?: Collar[];
  collarCoordinateSurveyLogs?: CollarCoordinateSurveyLog[];
  drillPlans?: DrillPlan[];
  siteCoordinates?: SiteCoordinate[];
  surveyLogs?: SurveyLog[];
}

export interface CreateGroundWaterIndicationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GroundWaterIndicationId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateGroundWaterIndicationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GroundWaterIndicationId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateGroutTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GroutTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface GroutType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  GroutTypeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateGroutTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  GroutTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateHoleDiameterDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  Diametercm?: number;
  DiameterIn?: number;
  HoleDiameterId?: string;
  Ideallm?: number;
  IsDefaultInd?: boolean;
  RodLengthm?: number;
  SortOrder?: number;
}

export interface UpdateHoleDiameterDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  Diametercm?: number;
  DiameterIn?: number;
  HoleDiameterId?: string;
  Ideallm?: number;
  IsDefaultInd?: boolean;
  RodLengthm?: number;
  SortOrder?: number;
  magSusLogs?: MagSusLog[];
}

export interface CreateHolePurposeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Category?: string;
  Description?: string;
  HolePurposeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateHolePurposeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Category?: string;
  Description?: string;
  HolePurposeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
  holePurposeDetails?: HolePurposeDetail[];
}

export interface CreateHolePurposeDetailDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  HolePurpose?: string;
  HolePurposeDetailId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateHolePurposeDetailDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  HolePurpose?: string;
  HolePurposeDetailId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  holePurpose?: HolePurpose;
  drillPlans?: DrillPlan[];
}

export interface CreateHoleStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  HoleStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateHoleStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  HoleStatusId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  holes?: Hole[];
}

export interface CreateHoleTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoreSize?: string;
  Description?: string;
  HoleTypeId?: string;
  IsDefaultInd?: boolean;
  Method?: string;
  SortOrder?: number;
}

export interface UpdateHoleTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CoreSize?: string;
  Description?: string;
  HoleTypeId?: string;
  IsDefaultInd?: boolean;
  Method?: string;
  SortOrder?: number;
  collars?: Collar[];
  drillPlans?: DrillPlan[];
}

export interface CreateIncidentActionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IncidentActionId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface IncidentAction {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IncidentActionId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateIncidentActionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IncidentActionId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateIncidentSeverityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IncidentSeverityId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface IncidentSeverity {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IncidentSeverityId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateIncidentSeverityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IncidentSeverityId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateIncidentTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IncidentTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface IncidentType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IncidentTypeId: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateIncidentTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IncidentTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateInstrumentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  InstrumentId?: string;
  InstrumentType?: string;
  IsDefaultInd?: boolean;
  Priority?: number;
  SortOrder?: number;
}

export interface UpdateInstrumentDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  InstrumentId?: string;
  InstrumentType?: string;
  IsDefaultInd?: boolean;
  Priority?: number;
  SortOrder?: number;
  instrumentType?: InstrumentType;
  collarCoordinateSurveyLogs?: CollarCoordinateSurveyLog[];
  magSusLogs?: MagSusLog[];
  ptMagSusLogs?: PtMagSusLog[];
  siteCoordinates?: SiteCoordinate[];
  surveyLogs?: SurveyLog[];
}

export interface CreateInstrumentTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  InstrumentTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateInstrumentTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  InstrumentTypeId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  instruments?: Instrument[];
}

export interface CreateIntactRockStrengthDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IntactRockStrengthId?: string;
  IRSValue?: number;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateIntactRockStrengthDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IntactRockStrengthId?: string;
  IRSValue?: number;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateIntensityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Alteration?: boolean;
  Description?: string;
  IntensityId?: string;
  IsDefaultInd?: boolean;
  Mineral?: boolean;
  Oxidation?: boolean;
  Plane?: boolean;
  SortOrder?: number;
  Structure?: boolean;
  Weathering?: boolean;
}

export interface UpdateIntensityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Alteration?: boolean;
  Description?: string;
  IntensityId?: string;
  IsDefaultInd?: boolean;
  Mineral?: boolean;
  Oxidation?: boolean;
  Plane?: boolean;
  SortOrder?: number;
  Structure?: boolean;
  Weathering?: boolean;
  ptGeologyLogs?: PtGeologyLog[];
  rockMechanicLogsViaStructureInt?: RockMechanicLog[];
  rockMechanicLogsViaWaLatitudeLongitudeRockAltInt?: RockMechanicLog[];
  structureLogs?: StructureLog[];
  structurePtLogsViaAlbite?: StructurePtLog[];
  structurePtLogsViaBiotite?: StructurePtLog[];
  structurePtLogsViaCarboNationale?: StructurePtLog[];
  structurePtLogsViaChlorite?: StructurePtLog[];
  structurePtLogsViaHematite?: StructurePtLog[];
  structurePtLogsViaIntensity?: StructurePtLog[];
  structurePtLogsViaMagnetite?: StructurePtLog[];
  structurePtLogsViaPyrite?: StructurePtLog[];
  structurePtLogsViaSericite?: StructurePtLog[];
  structurePtLogsViaSilica?: StructurePtLog[];
}

export interface CreateKinematicIndicatorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  KinematicIndicatorId?: string;
  SortOrder?: number;
}

export interface UpdateKinematicIndicatorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  KinematicIndicatorId?: string;
  SortOrder?: number;
  structureLogs?: StructureLog[];
}

export interface CreateLeaseStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LeaseStatusId?: string;
  SortOrder?: number;
}

export interface UpdateLeaseStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LeaseStatusId?: string;
  SortOrder?: number;
  tenementsViaLeaseStatus?: Tenement[];
  tenementsViaRegStatus?: Tenement[];
}

export interface CreateLineamentTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LineamentTypeId?: string;
  SortOrder?: number;
}

export interface UpdateLineamentTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LineamentTypeId?: string;
  SortOrder?: number;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateLithGrainsizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LithGrainsizeId?: string;
  SortOrder?: number;
}

export interface UpdateLithGrainsizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LithGrainsizeId?: string;
  SortOrder?: number;
  ptGeologyLogs?: PtGeologyLog[];
}

export interface CreateLithologyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CodingSystem?: string;
  COMPGRP?: string;
  Description?: string;
  DESDOM?: string;
  GLVC?: number;
  Group?: string;
  IsDefaultInd?: boolean;
  LithologyId?: string;
  ParentCd?: string;
  SortOrder?: number;
}

export interface UpdateLithologyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CodingSystem?: string;
  COMPGRP?: string;
  Description?: string;
  DESDOM?: string;
  GLVC?: number;
  Group?: string;
  IsDefaultInd?: boolean;
  LithologyId?: string;
  ParentCd?: string;
  SortOrder?: number;
  codingSystem?: CodingSystem;
  parentCd?: ParentCode;
  ptGeologyLogs?: PtGeologyLog[];
  ptMappingLogs?: PtMappingLog[];
  rockMechanicLogs?: RockMechanicLog[];
  specificGravityPtLogs?: SpecificGravityPtLog[];
  structurePtLogs?: StructurePtLog[];
}

export interface CreateLithRegOvptDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LithRegOvptId?: string;
  SortOrder?: number;
}

export interface UpdateLithRegOvptDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LithRegOvptId?: string;
  SortOrder?: number;
  ptGeologyLogs?: PtGeologyLog[];
}

export interface CreateLithTextureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LithTextureId?: string;
  SortOrder?: number;
}

export interface UpdateLithTextureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LithTextureId?: string;
  SortOrder?: number;
  ptGeologyLogs?: PtGeologyLog[];
}

export interface CreateLodeCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LodeCodeId?: string;
  SortOrder?: number;
}

export interface LodeCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  LodeCodeId: string;
  SortOrder: number;
}

export interface UpdateLodeCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LodeCodeId?: string;
  SortOrder?: number;
}

export interface CreateLoggingEventTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LoggingEventTypeId?: string;
  SortOrder?: number;
}

export interface UpdateLoggingEventTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  LoggingEventTypeId?: string;
  SortOrder?: number;
  loggingEvents?: LoggingEvent[];
  ptLoggingEvents?: PtLoggingEvent[];
}

export interface CreateMachineryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Company?: string;
  ActiveInd?: boolean;
  ClassificationCode?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  MachineryId?: string;
  SortOrder?: number;
}

export interface UpdateMachineryDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Company?: string;
  ActiveInd?: boolean;
  ClassificationCode?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  MachineryId?: string;
  SortOrder?: number;
  classification?: MachineryClassification;
  company?: Company;
  drillMethodLogsViaDrillCompany?: DrillMethodLog[];
  drillMethodLogsViaDrillRigType?: DrillMethodLog[];
  rigSetups?: RigSetup[];
}

export interface CreateMachineryClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MachineryClassificationId?: string;
  SortOrder?: number;
}

export interface UpdateMachineryClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MachineryClassificationId?: string;
  SortOrder?: number;
  machinerys?: Machinery[];
}

export interface CreateMachineryStatusClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MachineryStatusClassificationId?: string;
  SortOrder?: number;
}

export interface MachineryStatusClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MachineryStatusClassificationId: string;
  SortOrder: number;
}

export interface UpdateMachineryStatusClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MachineryStatusClassificationId?: string;
  SortOrder?: number;
}

export interface CreateMagIntDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MagIntId?: string;
  SortOrder?: number;
}

export interface MagInt {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MagIntId: string;
  SortOrder: number;
}

export interface UpdateMagIntDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MagIntId?: string;
  SortOrder?: number;
}

export interface CreateMagSusFactorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MagSusFactorId?: string;
  MultiplicationFactor?: number;
  SortOrder?: number;
}

export interface UpdateMagSusFactorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MagSusFactorId?: string;
  MultiplicationFactor?: number;
  SortOrder?: number;
  magSusLogs?: MagSusLog[];
  ptMagSusLogs?: PtMagSusLog[];
}

export interface CreateMapSheetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MapSheetId?: string;
  SortOrder?: number;
}

export interface UpdateMapSheetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MapSheetId?: string;
  SortOrder?: number;
  sites?: Site[];
}

export interface CreateMapSurfaceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MapSurfaceId?: string;
  SortOrder?: number;
}

export interface UpdateMapSurfaceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MapSurfaceId?: string;
  SortOrder?: number;
  ptMappingLogs?: PtMappingLog[];
}

export interface CreateMatrixCompDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MatrixCompId?: string;
  SortOrder?: number;
}

export interface MatrixComp {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MatrixCompId: string;
  SortOrder: number;
}

export interface UpdateMatrixCompDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MatrixCompId?: string;
  SortOrder?: number;
}

export interface CreateMeetingTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MeetingTypeId?: string;
  SortOrder?: number;
}

export interface MeetingType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MeetingTypeId: string;
  SortOrder: number;
}

export interface UpdateMeetingTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MeetingTypeId?: string;
  SortOrder?: number;
}

export interface CreateMeshSizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MeshSizeId?: string;
  SortOrder?: number;
}

export interface UpdateMeshSizeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MeshSizeId?: string;
  SortOrder?: number;
  ptSamples?: PtSample[];
}

export interface CreateMetamorphicGradeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MetamorphicGradeId?: string;
  SortOrder?: number;
}

export interface MetamorphicGrade {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MetamorphicGradeId: string;
  SortOrder: number;
}

export interface UpdateMetamorphicGradeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MetamorphicGradeId?: string;
  SortOrder?: number;
}

export interface CreateMinCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  IsSulphide?: boolean;
  MinCodeId?: string;
  SortOrder?: number;
}

export interface UpdateMinCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  IsSulphide?: boolean;
  MinCodeId?: string;
  SortOrder?: number;
  ptGeologyLogsViaMin?: PtGeologyLog[];
  ptGeologyLogsViaSulph?: PtGeologyLog[];
  rockMechanicLogsViaFillMin1?: RockMechanicLog[];
  rockMechanicLogsViaFillMin2?: RockMechanicLog[];
  structurePtLogsViaJointFiLatitudeLongitudeMin?: StructurePtLog[];
  structurePtLogsViaMin1Cd?: StructurePtLog[];
  structurePtLogsViaMin2Cd?: StructurePtLog[];
}

export interface CreateMinIntDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MinIntId?: string;
  SortOrder?: number;
}

export interface MinInt {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MinIntId: string;
  SortOrder: number;
}

export interface UpdateMinIntDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MinIntId?: string;
  SortOrder?: number;
}

export interface CreateMinPotentialDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MinPotentialId?: string;
  SortOrder?: number;
}

export interface MinPotential {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MinPotentialId: string;
  SortOrder: number;
}

export interface UpdateMinPotentialDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MinPotentialId?: string;
  SortOrder?: number;
}

export interface CreateMinStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MinStyleId?: string;
  SortOrder?: number;
}

export interface UpdateMinStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MinStyleId?: string;
  SortOrder?: number;
  ptGeologyLogsViaMinStyle?: PtGeologyLog[];
  ptGeologyLogsViaSulphStyle?: PtGeologyLog[];
}

export interface CreateMonthsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MonthsId?: string;
  SortOrder?: number;
}

export interface Months {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MonthsId: string;
  SortOrder: number;
}

export interface UpdateMonthsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MonthsId?: string;
  SortOrder?: number;
}

export interface CreateMovementSenseDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MovementSenseId?: string;
  SortOrder?: number;
}

export interface UpdateMovementSenseDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MovementSenseId?: string;
  SortOrder?: number;
  structureLogs?: StructureLog[];
  structurePtLogs?: StructurePtLog[];
}

export interface CreateOpenJointSetsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OpenJointSetsId?: string;
  SortOrder?: number;
}

export interface UpdateOpenJointSetsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OpenJointSetsId?: string;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateOrientationPositionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OrientationPositionId?: string;
  SortOrder?: number;
}

export interface OrientationPosition {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  OrientationPositionId: string;
  SortOrder: number;
}

export interface UpdateOrientationPositionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OrientationPositionId?: string;
  SortOrder?: number;
}

export interface CreateOrientationQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OrientationQualityId?: string;
  SortOrder?: number;
}

export interface UpdateOrientationQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OrientationQualityId?: string;
  SortOrder?: number;
  coreRecoveryRunLogs?: CoreRecoveryRunLog[];
  fractureCountLogs?: FractureCountLog[];
  rockQualityDesignationLogs?: RockQualityDesignationLog[];
  structurePtLogs?: StructurePtLog[];
}

export interface CreateOrientationTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OrientationTypeId?: string;
  SortOrder?: number;
}

export interface UpdateOrientationTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OrientationTypeId?: string;
  SortOrder?: number;
  fractureCountLogs?: FractureCountLog[];
}

export interface CreateOxidationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OxidationId?: string;
  SortOrder?: number;
}

export interface Oxidation {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  OxidationId: string;
  SortOrder: number;
}

export interface UpdateOxidationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OxidationId?: string;
  SortOrder?: number;
}

export interface CreateOxidationStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OxidationStyleId?: string;
  SortOrder?: number;
}

export interface OxidationStyle {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  OxidationStyleId: string;
  SortOrder: number;
}

export interface UpdateOxidationStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  OxidationStyleId?: string;
  SortOrder?: number;
}

export interface CreateParageneticStageDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ParageneticStageId?: string;
  SortOrder?: number;
}

export interface UpdateParageneticStageDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ParageneticStageId?: string;
  SortOrder?: number;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateParentCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ParentCodeId?: string;
  SortOrder?: number;
}

export interface UpdateParentCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ParentCodeId?: string;
  SortOrder?: number;
  lithologys?: Lithology[];
}

export interface CreatePersonDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Company?: string;
  Description?: string;
  Email?: string;
  IsDefaultInd?: boolean;
  PersonId?: string;
  PersonType?: string;
  SortOrder?: number;
}

export interface UpdatePersonDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Company?: string;
  Description?: string;
  Email?: string;
  IsDefaultInd?: boolean;
  PersonId?: string;
  PersonType?: string;
  SortOrder?: number;
  company?: Company;
  personType?: PersonType;
  collarsViaResponsiblePerson?: Collar[];
  collarsViaResponsiblePerson2?: Collar[];
  coreRecoveryRunLogs?: CoreRecoveryRunLog[];
  cycloneCleaningLogsViaDriLatitudeLongitudeOperator?: CycloneCleaningLog[];
  cycloneCleaningLogsViaLoggedBy?: CycloneCleaningLog[];
  drillPlans?: DrillPlan[];
  fractureCountLogs?: FractureCountLog[];
  loggingEvents?: LoggingEvent[];
  magSusLogs?: MagSusLog[];
  ptGeologyLogs?: PtGeologyLog[];
  ptMagSusLogs?: PtMagSusLog[];
  ptMappingLogs?: PtMappingLog[];
  ptSamplesViaLoggedBy?: PtSample[];
  ptSamplesViaSampledBy?: PtSample[];
  ptSampleQcsViaLoggedBy?: PtSampleQc[];
  ptSampleQcsViaSampledBy?: PtSampleQc[];
  rigSetupsViaDownHoleSurveyDriller?: RigSetup[];
  rigSetupsViaDrillSupervisor?: RigSetup[];
  rigSetupsViaFinalGeologist?: RigSetup[];
  rigSetupsViaFinalSetupApprovedBy?: RigSetup[];
  rigSetupsViaFinalSetupDrillSupervisor?: RigSetup[];
  rigSetupsViaPadInspectionCompletedBy?: RigSetup[];
  rockMechanicLogs?: RockMechanicLog[];
  rockQualityDesignationLogs?: RockQualityDesignationLog[];
  sitesViaGeologist?: Site[];
  sitesViaValidatedBy?: Site[];
  siteCoordinates?: SiteCoordinate[];
  specificGravityPtLogs?: SpecificGravityPtLog[];
  standardSampleQcs?: StandardSampleQc[];
  structureLogs?: StructureLog[];
  surveyLogs?: SurveyLog[];
  xrfSamplesViaLoggedBy?: XrfSample[];
  xrfSamplesViaSampledBy?: XrfSample[];
  xrfSampleQcsViaLoggedBy?: XrfSampleQc[];
  xrfSampleQcsViaSampledBy?: XrfSampleQc[];
}

export interface CreatePersonTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PersonTypeId?: string;
  SortOrder?: number;
}

export interface UpdatePersonTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PersonTypeId?: string;
  SortOrder?: number;
  persons?: Person[];
}

export interface CreatePetrologyTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PetrologyTypeId?: string;
  SortOrder?: number;
}

export interface PetrologyType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  PetrologyTypeId: string;
  SortOrder: number;
}

export interface UpdatePetrologyTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PetrologyTypeId?: string;
  SortOrder?: number;
}

export interface CreatePhotoClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PhotoClassificationId?: string;
  SortOrder?: number;
}

export interface PhotoClassification {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  PhotoClassificationId: string;
  SortOrder: number;
}

export interface UpdatePhotoClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PhotoClassificationId?: string;
  SortOrder?: number;
}

export interface CreatePhotoLocationTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PhotoLocationTypeId?: string;
  SortOrder?: number;
}

export interface PhotoLocationType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  PhotoLocationTypeId: string;
  SortOrder: number;
}

export interface UpdatePhotoLocationTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PhotoLocationTypeId?: string;
  SortOrder?: number;
}

export interface CreatePhotoTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PhotoTypeId?: string;
  SortOrder?: number;
}

export interface PhotoType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  PhotoTypeId: string;
  SortOrder: number;
}

export interface UpdatePhotoTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PhotoTypeId?: string;
  SortOrder?: number;
}

export interface CreatePlugMaterialDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PlugMaterialId?: string;
  SortOrder?: number;
}

export interface PlugMaterial {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  PlugMaterialId: string;
  SortOrder: number;
}

export interface UpdatePlugMaterialDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PlugMaterialId?: string;
  SortOrder?: number;
}

export interface CreateProgramCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  DefaultProgramType?: string;
  Description?: string;
  ExampleFormat?: string;
  IsDefaultInd?: boolean;
  ProgramCodeId?: string;
  SortOrder?: number;
}

export interface UpdateProgramCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  DefaultProgramType?: string;
  Description?: string;
  ExampleFormat?: string;
  IsDefaultInd?: boolean;
  ProgramCodeId?: string;
  SortOrder?: number;
  defaultProgramType?: ProgramType;
  drillPrograms?: DrillProgram[];
}

export interface CreateProgramTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Category?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  ProgramTypeId?: string;
  SortOrder?: number;
}

export interface UpdateProgramTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Category?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  ProgramTypeId?: string;
  SortOrder?: number;
  drillPrograms?: DrillProgram[];
  programCodes?: ProgramCode[];
  sites?: Site[];
}

export interface CreateProtolithCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ProtolithCodeId?: string;
  SortOrder?: number;
}

export interface ProtolithCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ProtolithCodeId: string;
  SortOrder: number;
}

export interface UpdateProtolithCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ProtolithCodeId?: string;
  SortOrder?: number;
}

export interface CreateProvenanceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ProvenanceId?: string;
  SortOrder?: number;
}

export interface Provenance {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ProvenanceId: string;
  SortOrder: number;
}

export interface UpdateProvenanceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ProvenanceId?: string;
  SortOrder?: number;
}

export interface CreatePtSiteTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PTSiteTypeId?: string;
  SortOrder?: number;
}

export interface UpdatePtSiteTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  PTSiteTypeId?: string;
  SortOrder?: number;
  sites?: Site[];
}

export interface CreateQcGradeRangeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Class?: string;
  Element?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Lower?: number;
  QCGradeRangeId?: string;
  SortOrder?: number;
  Threshold?: number;
  Upper?: number;
}

export interface UpdateQcGradeRangeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Class?: string;
  Element?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Lower?: number;
  QCGradeRangeId?: string;
  SortOrder?: number;
  Threshold?: number;
  Upper?: number;
  element?: AssayElement;
}

export interface CreateRegionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RegionId?: string;
  SortOrder?: number;
}

export interface UpdateRegionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RegionId?: string;
  SortOrder?: number;
  countrys?: Country[];
}

export interface CreateRelogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RelogId?: string;
  SortOrder?: number;
}

export interface UpdateRelogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RelogId?: string;
  SortOrder?: number;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateReportingClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ReportingClassificationId?: string;
  SortOrder?: number;
}

export interface UpdateReportingClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ReportingClassificationId?: string;
  SortOrder?: number;
  reportingTypes?: ReportingType[];
}

export interface CreateReportingDatePeriodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ReportingDatePeriodId?: string;
  SortOrder?: number;
}

export interface ReportingDatePeriod {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  ReportingDatePeriodId: string;
  SortOrder: number;
}

export interface UpdateReportingDatePeriodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ReportingDatePeriodId?: string;
  SortOrder?: number;
}

export interface CreateReportingTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Classification?: string;
  CodeGroup?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  IsGrade?: boolean;
  ReportingTypeId?: string;
  SortOrder?: number;
  UnitCode?: string;
}

export interface UpdateReportingTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Classification?: string;
  CodeGroup?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  IsGrade?: boolean;
  ReportingTypeId?: string;
  SortOrder?: number;
  UnitCode?: string;
  classification?: ReportingClassification;
  codeGroup?: Department;
  unit?: Units;
  costCodeReportTypes?: CostCodeReportType[];
}

export interface CreateRigTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  DepthCapacity_m?: number;
  Description?: string;
  DrillMethod?: string;
  IsDefaultInd?: boolean;
  RigTypeId?: string;
  SortOrder?: number;
}

export interface UpdateRigTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  DepthCapacity_m?: number;
  Description?: string;
  DrillMethod?: string;
  IsDefaultInd?: boolean;
  RigTypeId?: string;
  SortOrder?: number;
  drillPrograms?: DrillProgram[];
}

export interface CreateRockMassFabricDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RockMassFabricId?: string;
  SortOrder?: number;
}

export interface UpdateRockMassFabricDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RockMassFabricId?: string;
  SortOrder?: number;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateRowStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RowStatusId?: string;
  SortOrder?: number;
}

export interface UpdateRowStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: number;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  RowStatusId?: string;
  SortOrder?: number;
  collars?: Collar[];
  collarCoordinateSurveyLogs?: CollarCoordinateSurveyLog[];
  coreRecoveryRuns?: CoreRecoveryRun[];
  coreRecoveryRunLogs?: CoreRecoveryRunLog[];
  cycloneCleanings?: CycloneCleaning[];
  cycloneCleaningLogs?: CycloneCleaningLog[];
  drillMethods?: DrillMethod[];
  drillMethodLogs?: DrillMethodLog[];
  fractureCounts?: FractureCount[];
  fractureCountLogs?: FractureCountLog[];
  geologyCombineds?: GeologyCombined[];
  magSuss?: MagSus[];
  magSusLogs?: MagSusLog[];
  metaDatas?: MetaData[];
  metaDataLogs?: MetaDataLog[];
  ptSamples?: PtSample[];
  ptSampleQcs?: PtSampleQc[];
  rigSetups?: RigSetup[];
  rockMechanics?: RockMechanic[];
  rockMechanicLogs?: RockMechanicLog[];
  rockQualityDesignations?: RockQualityDesignation[];
  rockQualityDesignationLogs?: RockQualityDesignationLog[];
  samples?: Sample[];
  sampleQcs?: SampleQc[];
  sampleRegisters?: SampleRegister[];
  shears?: Shear[];
  shearLogs?: ShearLog[];
  specificGravityPts?: SpecificGravityPt[];
  specificGravityPtLogs?: SpecificGravityPtLog[];
  standardSampleQcs?: StandardSampleQc[];
  structures?: Structure[];
  structureLogs?: StructureLog[];
  structurePtLogs?: StructurePtLog[];
  surveys?: Survey[];
  surveyLogs?: SurveyLog[];
  xrfSamples?: XrfSample[];
  xrfSampleQcs?: XrfSampleQc[];
}

export interface CreateSampleClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Priority?: number;
  SampleClassificationId?: string;
  SortOrder?: number;
}

export interface UpdateSampleClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Priority?: number;
  SampleClassificationId?: string;
  SortOrder?: number;
  samples?: Sample[];
  xrfSamples?: XrfSample[];
}

export interface CreateSampleConditionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SampleConditionId?: string;
  SortOrder?: number;
}

export interface UpdateSampleConditionDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SampleConditionId?: string;
  SortOrder?: number;
  samples?: Sample[];
  xrfSamples?: XrfSample[];
}

export interface CreateSampleMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SampleMethodId?: string;
  SortOrder?: number;
}

export interface UpdateSampleMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SampleMethodId?: string;
  SortOrder?: number;
  samples?: Sample[];
  sampleQcs?: SampleQc[];
  xrfSamples?: XrfSample[];
  xrfSampleQcs?: XrfSampleQc[];
}

export interface CreateSamplePackingTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SamplePackingTypeId?: string;
  SortOrder?: number;
}

export interface SamplePackingType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SamplePackingTypeId: string;
  SortOrder: number;
}

export interface UpdateSamplePackingTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SamplePackingTypeId?: string;
  SortOrder?: number;
}

export interface CreateSampleTestTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SampleTestTypeId?: string;
  SortOrder?: number;
}

export interface SampleTestType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SampleTestTypeId: string;
  SortOrder: number;
}

export interface UpdateSampleTestTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SampleTestTypeId?: string;
  SortOrder?: number;
}

export interface CreateSampleTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  BULK?: boolean;
  Description?: string;
  DH?: boolean;
  FS?: boolean;
  IsDefaultInd?: boolean;
  LS?: boolean;
  PET?: boolean;
  PRO?: boolean;
  PT?: boolean;
  SampleTypeId?: string;
  SortOrder?: number;
  XRF?: boolean;
}

export interface UpdateSampleTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  BULK?: boolean;
  Description?: string;
  DH?: boolean;
  FS?: boolean;
  IsDefaultInd?: boolean;
  LS?: boolean;
  PET?: boolean;
  PRO?: boolean;
  PT?: boolean;
  SampleTypeId?: string;
  SortOrder?: number;
  XRF?: boolean;
  drillMethodLogs?: DrillMethodLog[];
  magSusLogs?: MagSusLog[];
  ptMagSusLogs?: PtMagSusLog[];
  ptSamples?: PtSample[];
  ptSampleQcs?: PtSampleQc[];
  samples?: Sample[];
  sampleQcs?: SampleQc[];
  specificGravityPtLogs?: SpecificGravityPtLog[];
  standardSamples?: StandardSample[];
  xrfSamples?: XrfSample[];
  xrfSampleQcs?: XrfSampleQc[];
  xrfStandardSamples?: XrfStandardSample[];
}

export interface CreateSgDryMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SGDryMethodId?: string;
  SortOrder?: number;
}

export interface UpdateSgDryMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SGDryMethodId?: string;
  SortOrder?: number;
  specificGravityPtLogs?: SpecificGravityPtLog[];
}

export interface CreateSgMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SGMethodId?: string;
  SortOrder?: number;
}

export interface UpdateSgMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SGMethodId?: string;
  SortOrder?: number;
  specificGravityPtLogs?: SpecificGravityPtLog[];
}

export interface CreateShearAspectDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ShearAspectId?: string;
  SortOrder?: number;
}

export interface UpdateShearAspectDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ShearAspectId?: string;
  SortOrder?: number;
  shearLogs?: ShearLog[];
}

export interface CreateShiftDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ShiftId?: string;
  SortOrder?: number;
}

export interface UpdateShiftDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  ShiftId?: string;
  SortOrder?: number;
  samples?: Sample[];
}

export interface CreateSiteMonitoringTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SiteMonitoringTypeId?: string;
  SortOrder?: number;
}

export interface SiteMonitoringType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SiteMonitoringTypeId: string;
  SortOrder: number;
}

export interface UpdateSiteMonitoringTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SiteMonitoringTypeId?: string;
  SortOrder?: number;
}

export interface CreateSitePrepDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SitePrepId?: string;
  SortOrder?: number;
}

export interface SitePrep {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SitePrepId: string;
  SortOrder: number;
}

export interface UpdateSitePrepDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SitePrepId?: string;
  SortOrder?: number;
}

export interface CreateSoilHorizonDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SoilHorizonId?: string;
  SortOrder?: number;
}

export interface UpdateSoilHorizonDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SoilHorizonId?: string;
  SortOrder?: number;
  ptSamples?: PtSample[];
}

export interface CreateStandardSampleSourceTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MaxDepthColumn?: string;
  SampTable?: string;
  SecondarySourceIdColumn?: string;
  SortOrder?: number;
  SourceIdColumn?: string;
  SourceTable?: string;
  StandardSampleSourceTypeId?: string;
}

export interface StandardSampleSourceType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  MaxDepthColumn?: string;
  SampTable: string;
  SecondarySourceIdColumn?: string;
  SortOrder: number;
  SourceIdColumn: string;
  SourceTable: string;
  StandardSampleSourceTypeId: string;
}

export interface UpdateStandardSampleSourceTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  MaxDepthColumn?: string;
  SampTable?: string;
  SecondarySourceIdColumn?: string;
  SortOrder?: number;
  SourceIdColumn?: string;
  SourceTable?: string;
  StandardSampleSourceTypeId?: string;
}

export interface CreateStorageActivityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StorageActivityId?: string;
}

export interface StorageActivity {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StorageActivityId: string;
}

export interface UpdateStorageActivityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StorageActivityId?: string;
}

export interface CreateStorageLocationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StorageLocationId?: string;
}

export interface StorageLocation {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StorageLocationId: string;
}

export interface UpdateStorageLocationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StorageLocationId?: string;
}

export interface CreateStratigraphyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StratigraphyId?: string;
}

export interface Stratigraphy {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StratigraphyId: string;
}

export interface UpdateStratigraphyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StratigraphyId?: string;
}

export interface CreateStructAngleSetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructAngleSetId?: string;
}

export interface UpdateStructAngleSetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructAngleSetId?: string;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateStructClassDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructClassId?: string;
}

export interface UpdateStructClassDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructClassId?: string;
  structureLogs?: StructureLog[];
}

export interface CreateStructContinuityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructContinuityId?: string;
}

export interface StructContinuity {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  StructContinuityId: string;
}

export interface UpdateStructContinuityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructContinuityId?: string;
}

export interface CreateStructFillTextureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Ja_Rating?: number;
  JaRatingMed?: number;
  JaRatingThick?: number;
  JaRatingThin?: number;
  SortOrder?: number;
  StructFillTextureId?: string;
}

export interface UpdateStructFillTextureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Ja_Rating?: number;
  JaRatingMed?: number;
  JaRatingThick?: number;
  JaRatingThin?: number;
  SortOrder?: number;
  StructFillTextureId?: string;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateStructFillThicknessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructFillThicknessId?: string;
}

export interface UpdateStructFillThicknessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructFillThicknessId?: string;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateStructFillTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructFillTypeId?: string;
}

export interface UpdateStructFillTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructFillTypeId?: string;
  rockMechanicLogs?: RockMechanicLog[];
  structurePtLogs?: StructurePtLog[];
}

export interface CreateStructLineationTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructLineationTypeId?: string;
}

export interface UpdateStructLineationTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructLineationTypeId?: string;
  structureLogs?: StructureLog[];
}

export interface CreateStructPlaneTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructPlaneTypeId?: string;
}

export interface UpdateStructPlaneTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructPlaneTypeId?: string;
  structureLogs?: StructureLog[];
}

export interface CreateStructPtMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructPTMethodId?: string;
}

export interface UpdateStructPtMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructPTMethodId?: string;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateStructPtQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructPTQualityId?: string;
}

export interface UpdateStructPtQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructPTQualityId?: string;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateStructRoughnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructRoughnessId?: string;
}

export interface UpdateStructRoughnessDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructRoughnessId?: string;
  rockMechanicLogs?: RockMechanicLog[];
  structurePtLogs?: StructurePtLog[];
}

export interface CreateStructShapeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructShapeId?: string;
}

export interface UpdateStructShapeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructShapeId?: string;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateStructSpacingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructSpacingId?: string;
}

export interface UpdateStructSpacingDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructSpacingId?: string;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateStructTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructTypeId?: string;
}

export interface UpdateStructTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructTypeId?: string;
  ptGeologyLogs?: PtGeologyLog[];
  ptMappingLogs?: PtMappingLog[];
  rockMechanicLogs?: RockMechanicLog[];
  shearLogs?: ShearLog[];
  structureLogs?: StructureLog[];
  structurePtLogs?: StructurePtLog[];
}

export interface CreateStructWallContactTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructWallContactTypeId?: string;
}

export interface UpdateStructWallContactTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructWallContactTypeId?: string;
  rockMechanicLogs?: RockMechanicLog[];
}

export interface CreateStructWallRockCompetencyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Ja_Rating?: number;
  SortOrder?: number;
  StructWallRockCompetencyId?: string;
}

export interface UpdateStructWallRockCompetencyDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  Ja_Rating?: number;
  SortOrder?: number;
  StructWallRockCompetencyId?: string;
  rockMechanicLogs?: RockMechanicLog[];
  structurePtLogs?: StructurePtLog[];
}

export interface CreateStructZoneDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructZoneId?: string;
}

export interface UpdateStructZoneDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  StructZoneId?: string;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateSubjRecDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SubjRecId?: string;
}

export interface UpdateSubjRecDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SubjRecId?: string;
  samples?: Sample[];
}

export interface CreateSurveyMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  HorizontalAccuracy_mm?: number;
  IsDefaultInd?: boolean;
  Priority?: number;
  RLPriority?: number;
  SortOrder?: number;
  SurveyMethodId?: string;
  Type?: string;
  VerticalAccuracy_mm?: number;
}

export interface UpdateSurveyMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  HorizontalAccuracy_mm?: number;
  IsDefaultInd?: boolean;
  Priority?: number;
  RLPriority?: number;
  SortOrder?: number;
  SurveyMethodId?: string;
  Type?: string;
  VerticalAccuracy_mm?: number;
  collarCoordinateSurveyLogs?: CollarCoordinateSurveyLog[];
  siteCoordinates?: SiteCoordinate[];
}

export interface CreateSurveyReliabilityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SurveyReliabilityId?: string;
}

export interface UpdateSurveyReliabilityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SurveyReliabilityId?: string;
  surveyLogs?: SurveyLog[];
}

export interface CreateSynchStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SynchStatusId?: string;
}

export interface UpdateSynchStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SynchStatusId?: string;
  sites?: Site[];
}

export interface CreateTargetCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  ExampleName?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TargetCodeId?: string;
  TypicalTargetType?: string;
}

export interface TargetCode {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  ExampleName: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TargetCodeId: string;
  TypicalTargetType?: string;
}

export interface UpdateTargetCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  ExampleName?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TargetCodeId?: string;
  TypicalTargetType?: string;
}

export interface CreateTargetTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CommodityGroup?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TargetTypeId?: string;
}

export interface TargetType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  CommodityGroup?: string;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TargetTypeId: string;
}

export interface UpdateTargetTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  CommodityGroup?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TargetTypeId?: string;
}

export interface CreateTaskPriorityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TaskPriorityId?: string;
}

export interface TaskPriority {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TaskPriorityId: string;
}

export interface UpdateTaskPriorityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TaskPriorityId?: string;
}

export interface CreateTaskStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TaskStatusId?: string;
}

export interface TaskStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TaskStatusId: string;
}

export interface UpdateTaskStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TaskStatusId?: string;
}

export interface CreateTaskTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TaskTypeId?: string;
}

export interface TaskType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TaskTypeId: string;
}

export interface UpdateTaskTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TaskTypeId?: string;
}

export interface CreateTenementStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TenementStatusId?: string;
}

export interface TenementStatus {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  TenementStatusId: string;
}

export interface UpdateTenementStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TenementStatusId?: string;
}

export interface CreateTerrainDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TerrainId?: string;
}

export interface UpdateTerrainDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  TerrainId?: string;
  sites?: Site[];
}

export interface CreateUnitsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  UnitCode?: string;
  ActiveInd?: boolean;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  UnitDescription?: string;
  UnitsId?: string;
  UnitType?: string;
}

export interface UpdateUnitsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  UnitCode?: string;
  ActiveInd?: boolean;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  UnitDescription?: string;
  UnitsId?: string;
  UnitType?: string;
  unitType?: UnitType;
  assays?: Assay[];
  assayElements?: AssayElement[];
  assayLabMethods?: AssayLabMethod[];
  casingSizes?: CasingSize[];
  parameterTypes?: ParameterType[];
  ptSamples?: PtSample[];
  qcReferenceValues?: QcReferenceValue[];
  reportingTypes?: ReportingType[];
  rockMechanicLogs?: RockMechanicLog[];
  rockQualityDesignationLogs?: RockQualityDesignationLog[];
  samplesViaSampleAreaUnit?: Sample[];
  samplesViaSampleWeightUnit?: Sample[];
  sampleQcs?: SampleQc[];
  sites?: Site[];
  specificGravityPtLogsViaDiameterUnit?: SpecificGravityPtLog[];
  specificGravityPtLogsViaLengthUnit?: SpecificGravityPtLog[];
  specificGravityPtLogsViaUnit?: SpecificGravityPtLog[];
  specificGravityPtLogsViaWeightUnit?: SpecificGravityPtLog[];
  structurePtLogs?: StructurePtLog[];
  xrfs?: Xrf[];
  xrfSamples?: XrfSample[];
}

export interface CreateUnitTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  UnitTypeId?: string;
}

export interface UpdateUnitTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  UnitTypeId?: string;
  unitss?: Units[];
}

export interface CreateUserStatusTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  UserStatusTypeId?: string;
}

export interface UserStatusType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description?: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  UserStatusTypeId: string;
}

export interface UpdateUserStatusTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  UserStatusTypeId?: string;
}

export interface CreateValidationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ValidationId?: string;
}

export interface Validation {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  ValidationId: string;
}

export interface UpdateValidationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  ValidationId?: string;
}

export interface CreateVegetationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VegetationId?: string;
}

export interface UpdateVegetationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VegetationId?: string;
  sites?: Site[];
}

export interface CreateVeinCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VeinCodeId?: string;
}

export interface UpdateVeinCodeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VeinCodeId?: string;
  ptGeologyLogs?: PtGeologyLog[];
}

export interface CreateVeinStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VeinStyleId?: string;
}

export interface UpdateVeinStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VeinStyleId?: string;
  ptGeologyLogs?: PtGeologyLog[];
}

export interface CreateVeinTextureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VeinTextureId?: string;
}

export interface UpdateVeinTextureDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VeinTextureId?: string;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateVergenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VergenceId?: string;
}

export interface UpdateVergenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  VergenceId?: string;
  structurePtLogs?: StructurePtLog[];
}

export interface CreateWaterIntersectionTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WaterIntersectionTypeId?: string;
}

export interface WaterIntersectionType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  WaterIntersectionTypeId: string;
}

export interface UpdateWaterIntersectionTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WaterIntersectionTypeId?: string;
}

export interface CreateWaterQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WaterQualityId?: string;
}

export interface WaterQuality {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  WaterQualityId: string;
}

export interface UpdateWaterQualityDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WaterQualityId?: string;
}

export interface CreateWeatheringDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WeatheringId?: string;
}

export interface UpdateWeatheringDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WeatheringId?: string;
  ptGeologyLogs?: PtGeologyLog[];
  rockMechanicLogsViaWeatheringStrong?: RockMechanicLog[];
  rockMechanicLogsViaWeatheringWeak?: RockMechanicLog[];
  specificGravityPtLogs?: SpecificGravityPtLog[];
}

export interface CreateWeathStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WeathStyleId?: string;
}

export interface WeathStyle {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  ActiveInd: boolean;
  Description: string;
  IsDefaultInd: boolean;
  SortOrder: number;
  WeathStyleId: string;
}

export interface UpdateWeathStyleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  WeathStyleId?: string;
}

export interface CreateXrfBagTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  XRFBagTypeId?: string;
}

export interface UpdateXrfBagTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  XRFBagTypeId?: string;
  xrfHeaders?: XrfHeader[];
}

export interface CreateYoungingIndicatorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  YoungingIndicatorId?: string;
}

export interface UpdateYoungingIndicatorDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  YoungingIndicatorId?: string;
  structureLogs?: StructureLog[];
}

export interface CreateAssayBatchDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  BatchNo?: string;
  LabCode?: string;
  ActiveInd?: boolean;
  AssayBatchId?: string;
  BatchStatus?: string;
  Comments?: string;
  ContractId?: string;
  /** @format date-time */
  DispatchedDt?: string;
  DispatchNo?: string;
  /** @format date-time */
  LabFinalDt?: string;
  /** @format date-time */
  LabJobDt?: string;
  /** @format date-time */
  LabPrelimDt?: string;
  /** @format date-time */
  LabReceivedDt?: string;
  LabSamplePrep?: string;
  /** @format date-time */
  MergeDt?: string;
  ResultsCount?: number;
  ResultsMerged?: number;
  SampleCount?: number;
  SamplesMerged?: number;
  SourceFile?: string;
  Validated?: boolean;
  /** @format date-time */
  ValidatedDt?: string;
}

export interface UpdateAssayBatchDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  BatchNo?: string;
  LabCode?: string;
  ActiveInd?: boolean;
  AssayBatchId?: string;
  BatchStatus?: string;
  Comments?: string;
  ContractId?: string;
  /** @format date-time */
  DispatchedDt?: string;
  DispatchNo?: string;
  /** @format date-time */
  LabFinalDt?: string;
  /** @format date-time */
  LabJobDt?: string;
  /** @format date-time */
  LabPrelimDt?: string;
  /** @format date-time */
  LabReceivedDt?: string;
  LabSamplePrep?: string;
  /** @format date-time */
  MergeDt?: string;
  ResultsCount?: number;
  ResultsMerged?: number;
  SampleCount?: number;
  SamplesMerged?: number;
  SourceFile?: string;
  Validated?: boolean;
  /** @format date-time */
  ValidatedDt?: string;
  batchStatus?: AssayBatchStatus;
  lab?: AssayLab;
  assaysViaBatchNo?: Assay[];
  assaysViaLab?: Assay[];
  assayBatchDetailsViaBatchNo?: AssayBatchDetail[];
  assayBatchDetailsViaLab?: AssayBatchDetail[];
  xrfsViaBatchNo?: Xrf[];
  xrfsViaLab?: Xrf[];
}

export interface CreateAssayBatchDetailDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  BatchNo?: string;
  LabCode?: string;
  LabElement?: string;
  OriginalMethod?: string;
  ActiveInd?: boolean;
  AssayBatchDetailId?: string;
  Element?: string;
  GenericMethod?: string;
  Repeat?: string;
  UnitCode?: string;
}

export interface UpdateAssayBatchDetailDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  BatchNo?: string;
  LabCode?: string;
  LabElement?: string;
  OriginalMethod?: string;
  ActiveInd?: boolean;
  AssayBatchDetailId?: string;
  Element?: string;
  GenericMethod?: string;
  Repeat?: string;
  UnitCode?: string;
  batchNo?: AssayBatch;
  lab?: AssayBatch;
}

export interface CreateAssayBatchStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AssayBatchStatusId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateAssayBatchStatusDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  ActiveInd?: boolean;
  AssayBatchStatusId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  assayBatchs?: AssayBatch[];
}

export interface CreateAssayBatchStatusLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  AssayBatchStatusLogId?: string;
  ActiveInd?: boolean;
  BatchNo?: string;
  BatchStatus?: string;
  Comments?: string;
  LabCode?: string;
  /** @format date-time */
  LogDt?: string;
  Validated?: boolean;
}

export interface AssayBatchStatusLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  AssayBatchStatusLogId: string;
  ActiveInd: boolean;
  BatchNo: string;
  BatchStatus?: string;
  Comments?: string;
  LabCode: string;
  /** @format date-time */
  LogDt: string;
  Validated: boolean;
}

export interface UpdateAssayBatchStatusLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  AssayBatchStatusLogId?: string;
  ActiveInd?: boolean;
  BatchNo?: string;
  BatchStatus?: string;
  Comments?: string;
  LabCode?: string;
  /** @format date-time */
  LogDt?: string;
  Validated?: boolean;
}

export interface CreateAssayElementDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Element?: string;
  ActiveInd?: boolean;
  AssayElementId?: string;
  Description?: string;
  ElementGroup?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SystemUnits?: string;
}

export interface UpdateAssayElementDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Element?: string;
  ActiveInd?: boolean;
  AssayElementId?: string;
  Description?: string;
  ElementGroup?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  SystemUnits?: string;
  elementGroup?: AssayElementGroup;
  systemUnits?: Units;
  assayLabElementAliass?: AssayLabElementAlias[];
  qcFilteredsets?: QcFilteredset[];
  qcGradeRanges?: QcGradeRange[];
  qcReferenceValues?: QcReferenceValue[];
  qcStatisticalLimitss?: QcStatisticalLimits[];
  xrfs?: Xrf[];
}

export interface CreateAssayElementGroupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ElementGroup?: string;
  ActiveInd?: boolean;
  AssayElementGroupId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface UpdateAssayElementGroupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ElementGroup?: string;
  ActiveInd?: boolean;
  AssayElementGroupId?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
  assayElements?: AssayElement[];
}

export interface CreateAssayLabDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabCode?: string;
  ActiveInd?: boolean;
  AssayLabId?: string;
  DataSource?: string;
  Email?: string;
  IsDefaultInd?: boolean;
  LabContact1?: string;
  LabContact2?: string;
  LabContact3?: string;
  LabDescription?: string;
  LabLocation?: string;
  RackSize?: number;
  SortOrder?: number;
  WebSite?: string;
}

export interface UpdateAssayLabDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabCode?: string;
  ActiveInd?: boolean;
  AssayLabId?: string;
  DataSource?: string;
  Email?: string;
  IsDefaultInd?: boolean;
  LabContact1?: string;
  LabContact2?: string;
  LabContact3?: string;
  LabDescription?: string;
  LabLocation?: string;
  RackSize?: number;
  SortOrder?: number;
  WebSite?: string;
  assayBatchs?: AssayBatch[];
  assayLabElementAliass?: AssayLabElementAlias[];
  assayLabMethods?: AssayLabMethod[];
  qcFilteredsets?: QcFilteredset[];
  qcInsertionRules?: QcInsertionRule[];
}

export interface CreateAssayLabElementAliasDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabCode?: string;
  LabElement?: string;
  ActiveInd?: boolean;
  AssayLabElementAliasId?: string;
  DataSource?: string;
  Element?: string;
  Repeat?: string;
}

export interface UpdateAssayLabElementAliasDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabCode?: string;
  LabElement?: string;
  ActiveInd?: boolean;
  AssayLabElementAliasId?: string;
  DataSource?: string;
  Element?: string;
  Repeat?: string;
  element?: AssayElement;
  lab?: AssayLab;
  assaysViaElement?: Assay[];
  assaysViaLabElement?: Assay[];
  xrfs?: Xrf[];
}

export interface CreateAssayLabMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabCode?: string;
  LabMethod?: string;
  ActiveInd?: boolean;
  AssayLabMethodId?: string;
  ChargeWeightUnitCode?: string;
  DataSource?: string;
  Description?: string;
  GenericMethod?: string;
}

export interface UpdateAssayLabMethodDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LabCode?: string;
  LabMethod?: string;
  ActiveInd?: boolean;
  AssayLabMethodId?: string;
  ChargeWeightUnitCode?: string;
  DataSource?: string;
  Description?: string;
  GenericMethod?: string;
  chargeWeightUnit?: Units;
  genericMethod?: AssayMethodGeneric;
  lab?: AssayLab;
  assaysViaGenericMethod?: Assay[];
  assaysViaOriginalMethod?: Assay[];
  xrfs?: Xrf[];
}

export interface CreateAssayMethodGenericDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  GenericMethod?: string;
  ActiveInd?: boolean;
  AssayMethodGenericId?: string;
  DataSource?: string;
  Description?: string;
}

export interface UpdateAssayMethodGenericDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  GenericMethod?: string;
  ActiveInd?: boolean;
  AssayMethodGenericId?: string;
  DataSource?: string;
  Description?: string;
  assayLabMethods?: AssayLabMethod[];
  qcReferenceValues?: QcReferenceValue[];
}

export interface CreateQcAnalysisTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCAnalysisTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface QcAnalysisType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  QCAnalysisTypeId: string;
  Description?: string;
  IsDefaultInd: boolean;
  SortOrder: number;
}

export interface UpdateQcAnalysisTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCAnalysisTypeId?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  SortOrder?: number;
}

export interface CreateQcClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  FullDescription?: string;
  GridColumn?: number;
  IsDefaultInd?: boolean;
  OrderNo?: number;
  ParentQCClassification?: string;
  Position?: string;
  QCClassificationId?: string;
  QCGroup?: string;
  QCStage?: string;
  QCStageNo?: number;
  SortOrder?: number;
}

export interface UpdateQcClassificationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  FullDescription?: string;
  GridColumn?: number;
  IsDefaultInd?: boolean;
  OrderNo?: number;
  ParentQCClassification?: string;
  Position?: string;
  QCClassificationId?: string;
  QCGroup?: string;
  QCStage?: string;
  QCStageNo?: number;
  SortOrder?: number;
  qcGroup?: QcGroup;
  ptSampleQcs?: PtSampleQc[];
  sampleQcs?: SampleQc[];
  standardSampleQcs?: StandardSampleQc[];
  xrfSampleQcs?: XrfSampleQc[];
}

export interface CreateQcFilteredsetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCFilteredsetId?: string;
  /** @format date-time */
  EffectiveDt?: string;
  Element?: string;
  ElementGroup?: string;
  /** @format date-time */
  ExpiryDt?: string;
  FilterClassification?: string;
  FilterDescription?: string;
  FilterType?: string;
  FilterValue?: string;
  GradeRangeNm?: string;
  LabCode?: string;
  LabDescription?: string;
  LabPriority?: number;
  MaxGrade?: number;
  MinGrade?: number;
  Notes?: string;
  StatisticalLimits?: string;
  Target?: string;
  TargetType?: string;
  UnitCode?: string;
}

export interface UpdateQcFilteredsetDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCFilteredsetId?: string;
  /** @format date-time */
  EffectiveDt?: string;
  Element?: string;
  ElementGroup?: string;
  /** @format date-time */
  ExpiryDt?: string;
  FilterClassification?: string;
  FilterDescription?: string;
  FilterType?: string;
  FilterValue?: string;
  GradeRangeNm?: string;
  LabCode?: string;
  LabDescription?: string;
  LabPriority?: number;
  MaxGrade?: number;
  MinGrade?: number;
  Notes?: string;
  StatisticalLimits?: string;
  Target?: string;
  TargetType?: string;
  UnitCode?: string;
  element?: AssayElement;
  lab?: AssayLab;
}

export interface CreateQcGroupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCGroupId?: string;
  SortOrder?: number;
}

export interface UpdateQcGroupDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCGroupId?: string;
  SortOrder?: number;
  qcClassifications?: QcClassification[];
}

export interface CreateQcInsertionRuleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCInsertionRuleId?: string;
  BlankFrequency?: number;
  Code?: string;
  Description?: string;
  ETAL4Frequency?: number;
  FDupFrequency?: number;
  IsDefaultInd?: boolean;
  Laboratory?: string;
  Organization?: string;
  PrepDupFrequency?: number;
  RackSize?: number;
  SampleIdPrefix?: string;
  SampleIntervalSize?: number;
  SortOrder?: number;
  StandardFrequency?: number;
}

export interface UpdateQcInsertionRuleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCInsertionRuleId?: string;
  BlankFrequency?: number;
  Code?: string;
  Description?: string;
  ETAL4Frequency?: number;
  FDupFrequency?: number;
  IsDefaultInd?: boolean;
  Laboratory?: string;
  Organization?: string;
  PrepDupFrequency?: number;
  RackSize?: number;
  SampleIdPrefix?: string;
  SampleIntervalSize?: number;
  SortOrder?: number;
  StandardFrequency?: number;
  laboratory?: AssayLab;
  qcInsertionRuleStandardSequences?: QcInsertionRuleStandardSequence[];
}

export interface CreateQcInsertionRuleStandardSequenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCInsertionRuleStandardSequenceId?: string;
  IsDefaultInd?: boolean;
  IsRepeatStart?: boolean;
  QCInsertionRuleId?: string;
  SortOrder?: number;
  StandardId?: string;
}

export interface UpdateQcInsertionRuleStandardSequenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  QCInsertionRuleStandardSequenceId?: string;
  IsDefaultInd?: boolean;
  IsRepeatStart?: boolean;
  QCInsertionRuleId?: string;
  SortOrder?: number;
  StandardId?: string;
  qcInsertionRule?: QcInsertionRule;
  standard?: QcReference;
}

export interface CreateQcReferenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  StandardId?: string;
  DataSource?: string;
  /** @format date-time */
  Date_Received?: string;
  IsDefaultInd?: boolean;
  QCReferenceId?: string;
  SortOrder?: number;
  StandardType?: string;
  Supplier?: string;
}

export interface UpdateQcReferenceDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  StandardId?: string;
  DataSource?: string;
  /** @format date-time */
  Date_Received?: string;
  IsDefaultInd?: boolean;
  QCReferenceId?: string;
  SortOrder?: number;
  StandardType?: string;
  Supplier?: string;
  standardType?: QcReferenceType;
  qcInsertionRuleStandardSequences?: QcInsertionRuleStandardSequence[];
  standardSamples?: StandardSample[];
  standardSampleQcs?: StandardSampleQc[];
  xrfStandardSamples?: XrfStandardSample[];
}

export interface CreateQcReferenceTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCReferenceTypeId?: string;
  SortOrder?: number;
}

export interface UpdateQcReferenceTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCReferenceTypeId?: string;
  SortOrder?: number;
  qcReferences?: QcReference[];
}

export interface CreateQcReferenceValueDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Element?: string;
  GenericMethod?: string;
  StandardId?: string;
  ExpectedOutlier?: number;
  ExpectedStDev?: number;
  ExpectedValue?: number;
  Preferred?: number;
  QCReferenceValueId?: string;
  Units?: string;
  ValueType?: string;
}

export interface UpdateQcReferenceValueDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Element?: string;
  GenericMethod?: string;
  StandardId?: string;
  ExpectedOutlier?: number;
  ExpectedStDev?: number;
  ExpectedValue?: number;
  Preferred?: number;
  QCReferenceValueId?: string;
  Units?: string;
  ValueType?: string;
  units?: Units;
  valueType?: QcReferenceValueType;
}

export interface CreateQcReferenceValueTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCReferenceValueTypeId?: string;
  SortOrder?: number;
}

export interface UpdateQcReferenceValueTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCReferenceValueTypeId?: string;
  SortOrder?: number;
  qcReferenceValues?: QcReferenceValue[];
}

export interface CreateQcRuleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  CheckCRM?: string;
  CheckValue1?: number;
  CheckValue2?: number;
  Description?: string;
  Element?: string;
  ExcludeBDLRepeat?: boolean;
  ExcludeBDLStandard?: boolean;
  ExcludeORRepeat?: boolean;
  ExcludeORStandard?: boolean;
  ExcludeUPRepeat?: boolean;
  ExcludeUPScreenTest?: boolean;
  ExcludeUPStandard?: boolean;
  Pass_Pct?: number;
  QCCodesSQL?: string;
  QCRuleId?: string;
  QCType?: string;
  SortOrder?: number;
}

export interface QcRule {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  CheckCRM?: string;
  CheckValue1?: number;
  CheckValue2?: number;
  Description: string;
  Element?: string;
  ExcludeBDLRepeat: boolean;
  ExcludeBDLStandard: boolean;
  ExcludeORRepeat: boolean;
  ExcludeORStandard: boolean;
  ExcludeUPRepeat: boolean;
  ExcludeUPScreenTest: boolean;
  ExcludeUPStandard: boolean;
  Pass_Pct?: number;
  QCCodesSQL?: string;
  QCRuleId: string;
  QCType: string;
  SortOrder: number;
  qcType: QcType;
}

export interface QcType {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  Code: string;
  Description?: string;
  IsDefaultInd: boolean;
  QCCodesSQL?: string;
  QCTypeId: string;
  SortOrder: number;
  qcRules: QcRule[];
}

export interface UpdateQcRuleDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  CheckCRM?: string;
  CheckValue1?: number;
  CheckValue2?: number;
  Description?: string;
  Element?: string;
  ExcludeBDLRepeat?: boolean;
  ExcludeBDLStandard?: boolean;
  ExcludeORRepeat?: boolean;
  ExcludeORStandard?: boolean;
  ExcludeUPRepeat?: boolean;
  ExcludeUPScreenTest?: boolean;
  ExcludeUPStandard?: boolean;
  Pass_Pct?: number;
  QCCodesSQL?: string;
  QCRuleId?: string;
  QCType?: string;
  SortOrder?: number;
  qcType?: QcType;
}

export interface CreateQcStatisticalLimitsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Element?: string;
  Description?: string;
  ElementGroup?: string;
  FailureLimitSigma?: number;
  QCStatisticalLimitsId?: string;
  WarningLimitSigma?: number;
}

export interface UpdateQcStatisticalLimitsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Element?: string;
  Description?: string;
  ElementGroup?: string;
  FailureLimitSigma?: number;
  QCStatisticalLimitsId?: string;
  WarningLimitSigma?: number;
}

export interface CreateQcTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCCodesSQL?: string;
  QCTypeId?: string;
  SortOrder?: number;
}

export interface UpdateQcTypeDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Code?: string;
  Description?: string;
  IsDefaultInd?: boolean;
  QCCodesSQL?: string;
  QCTypeId?: string;
  SortOrder?: number;
  qcRules?: QcRule[];
}

export interface CreateAssayDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  AssayId?: string;
  Organization?: string;
  ActiveInd?: boolean;
  AssayClassification?: string;
  AssayResult?: string;
  AssayResultNum?: number;
  BatchNo?: string;
  Element?: string;
  GenericMethod?: string;
  JsonData?: string;
  LabCode?: string;
  LabElement?: string;
  LabSequence?: number;
  LimitLower?: number;
  LimitUpper?: number;
  OriginalMethod?: string;
  PassFail?: string;
  Preferred?: number;
  Reading?: string;
  Repeat?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleId?: string;
  SourceRowNumber?: number;
  SupersededById?: string;
  sysAssayStatus?: string;
  sysResult?: number;
  UnitCode?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateAssayDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  AssayId?: string;
  Organization?: string;
  ActiveInd?: boolean;
  AssayClassification?: string;
  AssayResult?: string;
  AssayResultNum?: number;
  BatchNo?: string;
  Element?: string;
  GenericMethod?: string;
  JsonData?: string;
  LabCode?: string;
  LabElement?: string;
  LabSequence?: number;
  LimitLower?: number;
  LimitUpper?: number;
  OriginalMethod?: string;
  PassFail?: string;
  Preferred?: number;
  Reading?: string;
  Repeat?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleId?: string;
  SourceRowNumber?: number;
  SupersededById?: string;
  sysAssayStatus?: string;
  sysResult?: number;
  UnitCode?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  assayClassification?: AssayClassification;
  batchNo?: AssayBatch;
  element?: AssayLabElementAlias;
  genericMethod?: AssayLabMethod;
  lab?: AssayBatch;
  labElement?: AssayLabElementAlias;
  organization?: Organization;
  originalMethod?: AssayLabMethod;
  sample?: SampleRegister;
  unit?: Units;
}

export interface CreatePivotedAssayResultsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PivotedAssayResultsId?: string;
  Au_AR452_ppbT?: number;
  Au_ARE145_ppbT?: number;
  Au_ARE155_ppmT?: number;
  Au_FA001_ppmT?: number;
  Au_FA51AAS_ppmT?: number;
  Au_FA450_ppmT?: number;
  Au_FA550_ppmT?: number;
  Au_FAA505_ppmT?: number;
  Au_FAE505_ppbT?: number;
  Au_FAG505_ppmT?: number;
  Au_UNK_ppbT?: number;
  Organization?: string;
  Preferred?: boolean;
  Repeat?: number;
  SampleId?: string;
  Wt_FAG505_gT?: number;
  Wt_WGH79_kgT?: number;
}

export interface PivotedAssayResults {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  PivotedAssayResultsId: string;
  Au_AR452_ppbT?: number;
  Au_ARE145_ppbT?: number;
  Au_ARE155_ppmT?: number;
  Au_FA001_ppmT?: number;
  Au_FA51AAS_ppmT?: number;
  Au_FA450_ppmT?: number;
  Au_FA550_ppmT?: number;
  Au_FAA505_ppmT?: number;
  Au_FAE505_ppbT?: number;
  Au_FAG505_ppmT?: number;
  Au_UNK_ppbT?: number;
  Organization?: string;
  Preferred?: boolean;
  Repeat?: number;
  SampleId?: string;
  Wt_FAG505_gT?: number;
  Wt_WGH79_kgT?: number;
}

export interface UpdatePivotedAssayResultsDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PivotedAssayResultsId?: string;
  Au_AR452_ppbT?: number;
  Au_ARE145_ppbT?: number;
  Au_ARE155_ppmT?: number;
  Au_FA001_ppmT?: number;
  Au_FA51AAS_ppmT?: number;
  Au_FA450_ppmT?: number;
  Au_FA550_ppmT?: number;
  Au_FAA505_ppmT?: number;
  Au_FAE505_ppbT?: number;
  Au_FAG505_ppmT?: number;
  Au_UNK_ppbT?: number;
  Organization?: string;
  Preferred?: boolean;
  Repeat?: number;
  SampleId?: string;
  Wt_FAG505_gT?: number;
  Wt_WGH79_kgT?: number;
}

export interface CreatePivotedXrfResultDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PivotedXRFResultId?: string;
  Organization?: string;
  Preferred?: boolean;
  Repeat?: number;
  SampleId?: string;
}

export interface PivotedXrfResult {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  PivotedXRFResultId: string;
  Organization?: string;
  Preferred?: boolean;
  Repeat?: number;
  SampleId?: string;
}

export interface UpdatePivotedXrfResultDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PivotedXRFResultId?: string;
  Organization?: string;
  Preferred?: boolean;
  Repeat?: number;
  SampleId?: string;
}

export interface CreateXrfDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  XRFId?: string;
  ActiveInd?: boolean;
  AssayResult?: string;
  AssayResultNum?: number;
  BatchNo?: string;
  Element?: string;
  GenericMethod?: string;
  LabCode?: string;
  LabElement?: string;
  OriginalMethod?: string;
  PassFail?: string;
  Preferred?: number;
  Reading?: string;
  Repeat?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleId?: string;
  SourceRowNumber?: number;
  SupersededById?: string;
  sysResult?: number;
  UnitCode?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  XRFHeaderId?: string;
}

export interface UpdateXrfDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  XRFId?: string;
  ActiveInd?: boolean;
  AssayResult?: string;
  AssayResultNum?: number;
  BatchNo?: string;
  Element?: string;
  GenericMethod?: string;
  LabCode?: string;
  LabElement?: string;
  OriginalMethod?: string;
  PassFail?: string;
  Preferred?: number;
  Reading?: string;
  Repeat?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleId?: string;
  SourceRowNumber?: number;
  SupersededById?: string;
  sysResult?: number;
  UnitCode?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  XRFHeaderId?: string;
  batchNo?: AssayBatch;
  element?: AssayElement;
  lab?: AssayBatch;
  labElement?: AssayLabElementAlias;
  organization?: Organization;
  originalMethod?: AssayLabMethod;
  unit?: Units;
  xrfHeader?: XrfHeader;
}

export interface CreateXrfHeaderDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  XRFHeaderId?: string;
  /** @format date-time */
  ActionDt?: string;
  ActiveInd?: boolean;
  BagType?: string;
  Collimated?: boolean;
  DataSource?: string;
  Inspector?: string;
  InstrumentSN?: string;
  JsonData?: string;
  Mode?: string;
  Reading?: string;
  Repeat?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleId?: string;
  SourceRowNumber?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
}

export interface UpdateXrfHeaderDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  Organization?: string;
  XRFHeaderId?: string;
  /** @format date-time */
  ActionDt?: string;
  ActiveInd?: boolean;
  BagType?: string;
  Collimated?: boolean;
  DataSource?: string;
  Inspector?: string;
  InstrumentSN?: string;
  JsonData?: string;
  Mode?: string;
  Reading?: string;
  Repeat?: string;
  ReportIncludeInd?: boolean;
  RowStatus?: number;
  SampleId?: string;
  SourceRowNumber?: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  bagType?: XrfBagType;
  organization?: Organization;
  sample?: SampleRegister;
  xrfs?: Xrf[];
}

export interface CreateVwQuickDrillPlanDto {
  DrillHoleId?: string;
  DrillPriority?: number;
  HoleNm?: string;
  HolePurpose?: string;
  HoleStatus?: string;
  HoleType?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ODSPriority?: number;
  Organization?: string;
  OtherHoleNm?: string;
  PlannedBy?: string;
  PlannedHoleNm?: string;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  Target?: string;
  vwQuickDrillPlanId?: string;
}

export interface VwQuickDrillPlan {
  DrillHoleId: string;
  DrillPriority: number;
  HoleNm?: string;
  HolePurpose?: string;
  HoleStatus?: string;
  HoleType?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ODSPriority: number;
  Organization: string;
  OtherHoleNm?: string;
  PlannedBy?: string;
  PlannedHoleNm?: string;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Project: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  Target?: string;
  vwQuickDrillPlanId: string;
}

export interface UpdateVwQuickDrillPlanDto {
  DrillHoleId?: string;
  DrillPriority?: number;
  HoleNm?: string;
  HolePurpose?: string;
  HoleStatus?: string;
  HoleType?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ODSPriority?: number;
  Organization?: string;
  OtherHoleNm?: string;
  PlannedBy?: string;
  PlannedHoleNm?: string;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  Target?: string;
  vwQuickDrillPlanId?: string;
}

export interface CreateVwCollarDto {
  ActiveInd?: boolean;
  ApprovedInd?: boolean;
  CasingDepth?: number;
  CollarId?: string;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  DataSource?: string;
  DrillHoleId?: string;
  Easting?: number;
  ExplorationCompany?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  NECollarSurveyId?: string;
  Northing?: number;
  Organization?: string;
  OrientationTool?: string;
  OtherHoleNm?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PlannedHoleNm?: string;
  PlannedTotalDepth?: number;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  Redox?: string;
  ReportIncludeInd?: boolean;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  RL?: number;
  RLCollarSurveyId?: string;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  vwCollarId?: string;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
  RowStatus?: RowStatus;
  rv?: string;
}

export interface VwCollar {
  ActiveInd: boolean;
  ApprovedInd: boolean;
  CasingDepth?: number;
  CollarId: string;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  CreatedBy: string;
  /** @format date-time */
  CreatedOnDt: string;
  DataSource: string;
  DrillHoleId: string;
  Easting?: number;
  ExplorationCompany?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  LoggingEventId: string;
  ModelUseInd: boolean;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  NECollarSurveyId?: string;
  Northing?: number;
  Organization: string;
  OrientationTool?: string;
  OtherHoleNm?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PlannedHoleNm?: string;
  PlannedTotalDepth?: number;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  Redox?: string;
  ReportIncludeInd: boolean;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  RL?: number;
  RLCollarSurveyId?: string;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  vwCollarId: string;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
  RowStatus?: RowStatus;
  rv?: string;
}

export interface UpdateVwCollarDto {
  ActiveInd?: boolean;
  ApprovedInd?: boolean;
  CasingDepth?: number;
  CollarId?: string;
  CollarType?: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  DataSource?: string;
  DrillHoleId?: string;
  Easting?: number;
  ExplorationCompany?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  LoggingEventId?: string;
  ModelUseInd?: boolean;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  NECollarSurveyId?: string;
  Northing?: number;
  Organization?: string;
  OrientationTool?: string;
  OtherHoleNm?: string;
  ParentCollarId?: string;
  Phase?: string;
  Pit?: string;
  PlannedHoleNm?: string;
  PlannedTotalDepth?: number;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  Redox?: string;
  ReportIncludeInd?: boolean;
  ResponsiblePerson?: string;
  ResponsiblePerson2?: string;
  RL?: number;
  RLCollarSurveyId?: string;
  Section?: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus?: number;
  vwCollarId?: string;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
  RowStatus?: RowStatus;
  rv?: string;
}

export interface CreateVwQuickDrillHoleDto {
  CollarId?: string;
  DrillHoleId?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HoleStatus?: string;
  HoleType?: string;
  Organization?: string;
  OtherHoleNm?: string;
  PlannedHoleNm?: string;
  PlannedTotalDepth?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  ReportIncludeInd?: boolean;
  ResponsiblePerson?: string;
  /** @format date-time */
  StartedOnDt?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationStatus?: number;
  vwQuickDrillHoleId?: string;
  RowStatus: number;
}

export interface VwQuickDrillHole {
  CollarId: string;
  DrillHoleId: string;
  /** @format date-time */
  FinishedOnDt?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HoleStatus?: string;
  HoleType?: string;
  Organization: string;
  OtherHoleNm?: string;
  PlannedHoleNm?: string;
  PlannedTotalDepth?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  ReportIncludeInd: boolean;
  ResponsiblePerson?: string;
  /** @format date-time */
  StartedOnDt?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationStatus: number;
  vwQuickDrillHoleId: string;
}

export interface UpdateVwQuickDrillHoleDto {
  CollarId?: string;
  DrillHoleId?: string;
  /** @format date-time */
  FinishedOnDt?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HoleStatus?: string;
  HoleType?: string;
  Organization?: string;
  OtherHoleNm?: string;
  PlannedHoleNm?: string;
  PlannedTotalDepth?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  ReportIncludeInd?: boolean;
  ResponsiblePerson?: string;
  /** @format date-time */
  StartedOnDt?: string;
  Tenement?: string;
  TotalDepth?: number;
  ValidationStatus?: number;
  vwQuickDrillHoleId?: string;
  RowStatus?: number;
}

export interface CreateVwDrillPlanDto {
  ActiveInd?: boolean;
  CreatedBy?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  DataSource?: string;
  DrillHoleId?: string;
  DrillPattern?: string;
  DrillPlanId?: string;
  DrillPriority?: number;
  DrillType?: string;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  InfillTarget?: string;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ODSPriority?: number;
  Organization?: string;
  OtherHoleNm?: string;
  Phase?: string;
  Pit?: string;
  PlannedAzimuth?: number;
  PlannedBy?: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedHoleNm?: string;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  QCInsertionRuleId?: string;
  ReportIncludeInd?: boolean;
  SitePrep?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TWF?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  vwDrillPlanId?: string;
  WaterTableDepth?: number;
  Zone?: string;
  RowStatus?: CreateVwDrillPlanDtoRowStatusEnum;
  rv?: string;
}

export interface VwDrillPlan {
  ActiveInd: boolean;
  CreatedBy: string;
  /** @format date-time */
  CreatedOnDt: string;
  DataSource: string;
  DrillHoleId: string;
  DrillPattern?: string;
  DrillPlanId: string;
  DrillPriority: number;
  DrillType?: string;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  InfillTarget?: string;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ODSPriority: number;
  Organization: string;
  OtherHoleNm?: string;
  Phase?: string;
  Pit?: string;
  PlannedAzimuth?: number;
  PlannedBy?: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedHoleNm?: string;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  QCInsertionRuleId?: string;
  ReportIncludeInd: boolean;
  SitePrep?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TWF?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  vwDrillPlanId: string;
  WaterTableDepth?: number;
  Zone?: string;
  RowStatus?: VwDrillPlanRowStatusEnum;
  rv?: string;
}

export interface UpdateVwDrillPlanDto {
  ActiveInd?: boolean;
  CreatedBy?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  DataSource?: string;
  DrillHoleId?: string;
  DrillPattern?: string;
  DrillPlanId?: string;
  DrillPriority?: number;
  DrillType?: string;
  Grid?: string;
  HoleNm?: string;
  HolePurpose?: string;
  HolePurposeDetail?: string;
  HoleStatus?: string;
  HoleType?: string;
  InfillTarget?: string;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ODSPriority?: number;
  Organization?: string;
  OtherHoleNm?: string;
  Phase?: string;
  Pit?: string;
  PlannedAzimuth?: number;
  PlannedBy?: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedHoleNm?: string;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project?: string;
  ProposedHoleNm?: string;
  Prospect?: string;
  QCInsertionRuleId?: string;
  ReportIncludeInd?: boolean;
  SitePrep?: string;
  SubTarget?: string;
  SupersededById?: string;
  Target?: string;
  Tenement?: string;
  TWF?: string;
  ValidationErrors?: string;
  ValidationStatus?: number;
  vwDrillPlanId?: string;
  WaterTableDepth?: number;
  Zone?: string;
  RowStatus?: UpdateVwDrillPlanDtoRowStatusEnum;
  rv?: string;
}

export interface DrillPlanBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillPlanId: string;
  ActiveInd: boolean;
  DataSource?: string;
  DrillPattern: string;
  DrillPriority: number;
  DrillType: string;
  Grid: string;
  HolePurpose: string;
  HolePurposeDetail: string;
  HoleType: string;
  InfillTarget?: string;
  ODSPriority: number;
  Organization: string;
  Phase: string;
  Pit: string;
  PlannedAzimuth?: number;
  PlannedBy: string;
  /** @format date-time */
  PlannedCompleteDt?: string;
  PlannedDip?: number;
  PlannedEasting?: number;
  PlannedNorthing?: number;
  PlannedRL?: number;
  /** @format date-time */
  PlannedStartDt?: string;
  PlannedTotalDepth?: number;
  Priority?: number;
  Project: string;
  Prospect: string;
  QCInsertionRuleId?: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SitePrep?: string;
  SubTarget: string;
  SupersededById?: string;
  Target: string;
  Tenement: string;
  TWF?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  WaterTableDepth?: number;
  Zone: string;
}

export interface CollarBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CollarId: string;
  ActiveInd: boolean;
  ApprovedInd: boolean;
  CasingDepth?: number;
  CollarType: string;
  Comments?: string;
  /** @format date-time */
  CoordinateDerivedOnDt?: string;
  DataSource: string;
  Easting?: number;
  ExplorationCompany: string;
  /** @format date-time */
  FinishedOnDt?: string;
  GeoPoint?: object;
  GeoPointWGS?: object;
  Grid: string;
  HolePurpose: string;
  HolePurposeDetail?: string;
  HoleType: string;
  LoggingEventId: string;
  ModelUseInd: boolean;
  NECollarCoordinateSurveyLogId: string;
  Northing?: number;
  Organization: string;
  OrientationTool?: string;
  ParentCollarId?: string;
  Phase: string;
  Pit: string;
  PreCollarDepth?: number;
  PreCollarId?: string;
  Priority?: number;
  Project: string;
  Prospect: string;
  Redox?: string;
  ReportIncludeInd: boolean;
  ResponsiblePerson: string;
  ResponsiblePerson2: string;
  RL?: number;
  RLCollarCoordinateSurveyLogId: string;
  RowStatus: number;
  Section: string;
  StartDepth?: number;
  /** @format date-time */
  StartedOnDt?: string;
  SubTarget: string;
  SupersededById?: string;
  Target: string;
  Tenement: string;
  TotalDepth?: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  WaterTableDepth?: number;
  /** @format date-time */
  WaterTableDepthMeasuredOnDt?: string;
}

export interface CollarCoordinateSurveyLogBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  CollarCoordinateSurveyLogId: string;
  ActiveInd: boolean;
  CollarId: string;
  Comments?: string;
  DataSource?: string;
  Easting?: number;
  Grid: string;
  Instrument: string;
  IsDeleted?: boolean;
  Northing?: number;
  Organization: string;
  Priority: number;
  RL?: number;
  RLSource?: string;
  RowStatus: number;
  SurveyBy?: string;
  SurveyCompany: string;
  SurveyMethod: string;
  /** @format date-time */
  SurveyOnDt?: string;
  Validated?: boolean;
  ValidatedStatus: number;
  ValidationErrors?: string;
  ValidationStatus: number;
}

export interface DrillMethodBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  DrillMethodId: string;
  ActiveInd: boolean;
  CollarId: string;
  DrillMethodNm?: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
}

export interface RigSetupBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  RigSetupId: string;
  ActiveInd: boolean;
  Comments?: string;
  DataSource?: string;
  DownHoleSurveyDriller: string;
  DownHoleSurveyDrillerSignature?: string;
  /** @format date-time */
  DownHoleSurveyDrillerSignatureDt?: string;
  DownHoleSurveyDrillingContractor: string;
  DownHoleSurveyRigNo: string;
  DrillingCompany: string;
  DrillingSignature?: string;
  /** @format date-time */
  DrillingSignatureDt?: string;
  DrillPlanId: string;
  DrillSupervisor: string;
  FinalGeologist: string;
  FinalGeologistSignature?: string;
  /** @format date-time */
  FinalGeologistSignatureDt?: string;
  FinalInclination?: number;
  FinalMagAzimuth?: number;
  FinalSetupApprovedBy: string;
  FinalSetupDrillSupervisor: string;
  FinalSetupDrillSupervisorSignature?: string;
  /** @format date-time */
  FinalSetupDrillSupervisorSignatureDt?: string;
  FinalSetupSignature?: string;
  /** @format date-time */
  FinalSetupSignatureDt?: string;
  Organization: string;
  PadInspectionCompletedBy: string;
  PadInspectionSignature?: string;
  /** @format date-time */
  PadInspectionSignatureDt?: string;
  ReportIncludeInd: boolean;
  RigAlignmentToolDip?: number;
  RigAlignmentToolMagAzi?: number;
  RowStatus: number;
  SupersededById?: string;
  SurveyDepth?: number;
  SurveyDip?: number;
  SurveyMagAzi?: number;
  SurveyReference?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
}

export interface GeologyCombinedLogBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  GeologyCombinedLogId: string;
  AC?: string;
  ActiveInd: boolean;
  AltAlbite?: string;
  AltBiotite?: string;
  AltCarbonate?: string;
  AltChlorite?: string;
  AltEpidote?: string;
  AltHematite?: string;
  AltLimonite?: string;
  AltMagnetite?: string;
  AltPyrite?: string;
  AltSericite?: string;
  AltSilica?: string;
  APY?: string;
  BQP?: number;
  CA?: string;
  CD?: string;
  CF?: string;
  ClastComp?: string;
  ClastDistribution?: string;
  Colour?: string;
  Comments?: string;
  COMPGRP?: string;
  COMPGRPLookup?: string;
  ContactRelation?: string;
  ContactTag?: string;
  Cp?: string;
  DepthFrom: number;
  DepthTo: number;
  GeologyCombinedId: string;
  GLVC?: number;
  GLVC3TSource?: string;
  GR?: string;
  GrainSize?: string;
  IntervalLength?: number;
  JsonData?: string;
  Lithology?: string;
  LithoSuperGr?: string;
  /** @format date-time */
  LoggedDt: string;
  LoggingEventId: string;
  Mag?: string;
  MatrixComp?: string;
  MatrixCompSecondary?: string;
  Midpoint?: number;
  MinPot?: number;
  MSVN_Pct?: number;
  MSVN_Thickness_cm?: number;
  Organization: string;
  Other?: string;
  Other_pct?: number;
  Po?: string;
  Po_MUD?: string;
  PQC?: number;
  Protolith?: string;
  Py?: string;
  PyGr?: string;
  PyMode?: string;
  PyMode1?: string;
  PyMode2?: string;
  Q?: string;
  QC?: number;
  QPC?: number;
  QT?: number;
  QuickLogInd: boolean;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SC?: string;
  SE?: string;
  SI?: string;
  Structure?: string;
  SupersededById?: string;
  Texture?: string;
  TUR?: string;
  Type_MSVN?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  Vein1_Pct?: number;
  Vein1_Thickness_cm?: number;
  Vein2_Pct?: number;
  Vein2_Thickness_cm?: number;
  Vein3_Pct?: number;
  Vein3_Thickness_cm?: number;
  Vein4_Pct?: number;
  Vein4_Thickness_cm?: number;
  Vein5_Pct?: number;
  Vein5_Thickness_cm?: number;
  Vein6_Pct?: number;
  Vein6_Thickness_cm?: number;
  VeinMin?: string;
  VeinMode?: string;
  VeinPct?: number;
  VeinText?: string;
  VG?: boolean;
  Weathering?: string;
}

export interface SurveyBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SurveyId: string;
  ActiveInd: boolean;
  CollarId: string;
  LoggingEventId: string;
  Organization: string;
  ReportIncludeInd: boolean;
  RowStatus: number;
  SupersededById?: string;
  SurveyNm?: string;
  ValidationErrors?: string;
  ValidationStatus: number;
}

export interface SurveyLogBase {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  SurveyLogId: string;
  ActiveInd: boolean;
  AzimuthDeviation?: number;
  AzimuthMagnetic?: number;
  AzimuthMagneticReversed?: number;
  AzimuthUTM?: number;
  AzimuthUTMField?: number;
  Comments?: string;
  DataSource?: string;
  Depth: number;
  Deviation?: string;
  Dip?: number;
  DipDeviation?: number;
  DownHoleSurveyMethod: string;
  Grid: string;
  LoggingEventId: string;
  MagneticFieldStrength?: number;
  MagneticInclination?: number;
  MagneticStatus?: string;
  Organization: string;
  RowStatus: number;
  SupersededById?: string;
  SurveyCompany: string;
  /** @format date-time */
  SurveyedOnDt?: string;
  SurveyId: string;
  SurveyInstrument: string;
  SurveyOperator: string;
  SurveyReliability: string;
  Validation?: boolean;
}

export interface UiDrillHole {
  uiDrillHoleId: string;
  DrillHoleId: string;
  Organization: string;
  HoleNm?: string;
  OtherHoleNm?: string;
  PlannedHoleNm?: string;
  ProposedHoleNm?: string;
  DrillPlanStatus: number;
  DrillPlan?: DrillPlanBase;
  CollarRowStatus: number;
  Collar?: CollarBase;
  CollarCoordinate?: CollarCoordinateSurveyLogBase;
  DrillMethod?: DrillMethodBase[];
  RigSetupRowStatus: number;
  RigSetup?: RigSetupBase;
  GeologyCombinedLogRowStatus: number;
  GeologyCombinedLog?: GeologyCombinedLogBase[];
  SurveyRowStatus: number;
  Survey?: SurveyBase;
  SurveyLogRowStatus: number;
  SurveyLog?: SurveyLogBase[];
  SampleRowStatus: number;
  Sample?: AllSamples[];
}

export interface UpdateUiDrillHoleDto {
  uiDrillHoleId?: string;
  DrillHoleId?: string;
  Organization?: string;
  HoleNm?: string;
  OtherHoleNm?: string;
  PlannedHoleNm?: string;
  ProposedHoleNm?: string;
  DrillPlanStatus?: number;
  DrillPlan?: DrillPlanBase;
  CollarRowStatus?: number;
  Collar?: CollarBase;
  CollarCoordinate?: CollarCoordinateSurveyLogBase;
  DrillMethod?: DrillMethodBase[];
  RigSetupRowStatus?: number;
  RigSetup?: RigSetupBase;
  GeologyCombinedLogRowStatus?: number;
  GeologyCombinedLog?: GeologyCombinedLogBase[];
  SurveyRowStatus?: number;
  Survey?: SurveyBase;
  SurveyLogRowStatus?: number;
  SurveyLog?: SurveyLogBase[];
  SampleRowStatus?: number;
  Sample?: AllSamples[];
  DrillPlanRowStatus?: number;
}

export interface SectionVersionDto {
  /**
   * Entity type description from Lookup.EntityType
   * @example "Collar"
   */
  Description: string;
  /**
   * Entity ID (UUID)
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  EntityId: string;
  /**
   * Entity type code (TinyInt)
   * @example 1
   */
  EntityTypeId: number;
  /**
   * ModifiedOnDt
   * @format date-time
   * @example ""
   */
  ModifiedOnDt: string;
  /**
   * ModifiedBy
   * @example ""
   */
  ModifiedBy: string;
  /**
   * Row version (timestamp) as base64 string
   * @example "AAAAAAAAA+E="
   */
  rv?: string;
}

export interface CreateUiAllSamplesDto {
  ReportIncludeInd?: boolean;
  ValidationStatus?: CreateUiAllSamplesDtoValidationStatusEnum;
  ValidationErrors?: string | null;
  RowStatus?: CreateUiAllSamplesDtoRowStatusEnum;
  SupersededById?: string;
  ActiveInd?: boolean;
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  AssayDispatchGroup?: string;
  AttributeGroup?: string;
  ChkType?: string;
  CollarId?: string;
  Comments?: string;
  Contamination?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DispatchCount?: number;
  DryFieldSampleWeight?: number;
  DupSpWeight?: string;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  FieldSampleWeight?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  IsLab?: boolean;
  LabSpWeight?: number;
  /** @format date-time */
  LastDispatchedDt?: string;
  LastLabDispatchId?: string;
  LoggedBy?: string;
  LogSpWeight?: number;
  Organization?: string;
  OriginalSampleId?: string;
  OriginalSampleNm?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  RodNo?: number;
  Sample_Recovery_pct?: number;
  SampleAreaUnitCode?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleId?: string;
  SampleMethod?: string;
  SampleNm?: string;
  SampleRecovery_Pct?: number;
  SampleRegisterRowStatus?: number;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Shift?: string;
  SourceTable?: string;
  StandardId?: string;
  SubjectiveRecovery?: string;
  Superseded?: boolean;
  uiAllSamplesId?: string;
  WitSpWeight?: number;
}

export interface UiAllSamples {
  ReportIncludeInd?: boolean;
  ValidationStatus?: UiAllSamplesValidationStatusEnum;
  ValidationErrors?: string | null;
  RowStatus?: UiAllSamplesRowStatusEnum;
  SupersededById?: string;
  ActiveInd?: boolean;
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  AssayDispatchGroup?: string;
  AttributeGroup?: string;
  ChkType?: string;
  CollarId?: string;
  Comments?: string;
  Contamination?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DispatchCount: number;
  DryFieldSampleWeight?: number;
  DupSpWeight?: string;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  FieldSampleWeight?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  IsLab: boolean;
  LabSpWeight?: number;
  /** @format date-time */
  LastDispatchedDt?: string;
  LastLabDispatchId?: string;
  LoggedBy?: string;
  LogSpWeight?: number;
  Organization: string;
  OriginalSampleId?: string;
  OriginalSampleNm?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  RodNo?: number;
  Sample_Recovery_pct?: number;
  SampleAreaUnitCode?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleId: string;
  SampleMethod?: string;
  SampleNm: string;
  SampleRecovery_Pct?: number;
  SampleRegisterRowStatus: number;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Shift?: string;
  SourceTable?: string;
  StandardId?: string;
  SubjectiveRecovery?: string;
  Superseded?: boolean;
  uiAllSamplesId: string;
  WitSpWeight?: number;
}

export interface UpdateUiAllSamplesDto {
  ReportIncludeInd?: boolean;
  ValidationStatus?: UpdateUiAllSamplesDtoValidationStatusEnum;
  ValidationErrors?: string | null;
  RowStatus?: UpdateUiAllSamplesDtoRowStatusEnum;
  SupersededById?: string;
  ActiveInd?: boolean;
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  AssayDispatchGroup?: string;
  AttributeGroup?: string;
  ChkType?: string;
  CollarId?: string;
  Comments?: string;
  Contamination?: string;
  DepthFrom?: number;
  DepthTo?: number;
  DispatchCount?: number;
  DryFieldSampleWeight?: number;
  DupSpWeight?: string;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  FieldSampleWeight?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  IsLab?: boolean;
  LabSpWeight?: number;
  /** @format date-time */
  LastDispatchedDt?: string;
  LastLabDispatchId?: string;
  LoggedBy?: string;
  LogSpWeight?: number;
  Organization?: string;
  OriginalSampleId?: string;
  OriginalSampleNm?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  RodNo?: number;
  Sample_Recovery_pct?: number;
  SampleAreaUnitCode?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleId?: string;
  SampleMethod?: string;
  SampleNm?: string;
  SampleRecovery_Pct?: number;
  SampleRegisterRowStatus?: number;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Shift?: string;
  SourceTable?: string;
  StandardId?: string;
  SubjectiveRecovery?: string;
  Superseded?: boolean;
  uiAllSamplesId?: string;
  WitSpWeight?: number;
}

export interface SpCalculateDuplicateRsd {
  /** Duplicate sample identifier */
  DuplicateSampleId: string;
  /** Original sample identifier */
  OriginalSampleId: string;
  /** Duplicate sample name */
  DuplicateSampleNm?: string;
  /** Original sample name */
  OriginalSampleNm?: string;
  /** Duplicate type (FDUP, PrepDUP, DUP) */
  DuplicateType?: string;
  /** Lab code */
  LabCode?: string;
  /** Batch number */
  BatchNo?: string;
  /**
   * Sample date
   * @format date-time
   */
  SampledDt?: string;
}

export interface SpGetGradeRange {
  /** Element symbol (e.g., Au, Cu, Ag) */
  Element: string;
  /** Grade range classification (e.g., Low, Medium, High) */
  GradeRange: string;
  /** Minimum grade value for this range */
  MinGrade: number;
  /** Maximum grade value for this range */
  MaxGrade: number;
  /** Unit of measurement (e.g., ppm, %, g/t) */
  UnitCode?: string;
  /** Lab code filter (NULL = applies to all labs) */
  LabCode?: string;
  /** Filter type classification */
  FilterType?: string;
  /** Filter classification detail */
  FilterClassification?: string;
  /** Filter description */
  FilterDescription?: string;
  /**
   * Effective date for this grade range configuration
   * @format date-time
   */
  EffectiveDt?: string;
  /**
   * Expiry date for this grade range configuration
   * @format date-time
   */
  ExpiryDt?: string;
  /** Sort order for display */
  SortOrder?: number;
}

export interface SpGetHoleValidation {
  BatchNo?: string;
  BatchStatus: string;
  Element?: string;
  FailCount?: number;
  FailureRate_Pct?: number;
  LabCode?: string;
  /** @format date-time */
  LabFinalDt?: string;
  PassCount?: number;
  TotalQCSamples?: number;
  WarnCount?: number;
}

export interface SpGlobalDashboardRequestDto {
  /**
   * Start date for data retrieval (ISO 8601 format)
   * @example "2025-01-01T00:00:00Z"
   */
  dateFrom: string;
  /**
   * End date for data retrieval (ISO 8601 format)
   * @example "2025-12-31T23:59:59Z"
   */
  dateTo: string;
  /**
   * Laboratory code filter
   * @maxLength 20
   * @example "ALS"
   */
  labCode?: string;
  /**
   * Element filter
   * @maxLength 50
   * @example "Au"
   */
  element?: string;
  /**
   * QC type filter
   * @maxLength 50
   * @example "STD"
   */
  qcType?: SpGlobalDashboardRequestDtoQcTypeEnum;
  /**
   * Standard ID filter
   * @maxLength 50
   * @example "OREAS-101"
   */
  standardId?: string;
  /**
   * Aggregation level for time series data
   * @default "DAILY"
   * @example "DAILY"
   */
  aggregationLevel?: SpGlobalDashboardRequestDtoAggregationLevelEnum;
}

export interface TimeSeriesDataDto {
  /**
   * Time period identifier (date string or batch number)
   * @example "2025-01-15"
   */
  period: string;
  /**
   * Element analyzed
   * @example "Au"
   */
  element: string;
  /**
   * QC sample type
   * @example "STD"
   */
  qcType: TimeSeriesDataDtoQcTypeEnum;
  /**
   * Laboratory code
   * @example "ALS"
   */
  labCode?: string;
  /**
   * Total number of QC samples
   * @example 45
   */
  totalSamples: number;
  /**
   * Number of samples that passed QC
   * @example 42
   */
  passCount: number;
  /**
   * Number of samples with warnings
   * @example 2
   */
  warnCount: number;
  /**
   * Number of samples that failed QC
   * @example 1
   */
  failCount: number;
  /**
   * Failure rate percentage
   * @example 2.22
   */
  failureRate_Pct: number;
  /**
   * Average Z-Score for standards
   * @example 0.15
   */
  avgZScore?: number;
  /**
   * Standard deviation of Z-Scores
   * @example 0.85
   */
  stDevZScore?: number;
  /**
   * Average RPD for duplicates
   * @example 5.2
   */
  avgRPD?: number;
  /**
   * Standard deviation of RPD
   * @example 3.1
   */
  stDevRPD?: number;
  /**
   * Average blank value
   * @example 0.002
   */
  avgBlankValue?: number;
  /**
   * Maximum blank value
   * @example 0.005
   */
  maxBlankValue?: number;
}

export interface SummaryStatisticsDto {
  /**
   * Metric name
   * @example "Overall"
   */
  metric: string;
  /**
   * Metric value
   * @example 1245
   */
  value: number;
  /**
   * Description of the metric
   * @example "Total QC Samples"
   */
  description: string;
}

export interface SpGlobalDashboardResponseDto {
  /** Time series aggregated QC data by period, element, and QC type */
  timeSeriesData: TimeSeriesDataDto[];
  /** Summary statistics including totals, averages, and counts */
  summaryStatistics: SummaryStatisticsDto[];
}

export interface SpGetHoleValidationEnhanced {
  AvgZScore?: number;
  /** @format date-time */
  BatchDate?: string;
  BatchNo: string;
  BlankCount?: number;
  DuplicateCount?: number;
  Element?: string;
  ElementMethodQCStatus: string;
  FailCount?: number;
  FailureRate_Pct?: number;
  GenericMethod?: string;
  LabCode: string;
  PassCount?: number;
  StandardCount?: number;
  TotalQC?: number;
  WarnCount?: number;
}

export interface SpGetGlobalChartsRequestDto {
  /**
   * Start date for chart data
   * @format date-time
   * @example "2024-01-01T00:00:00Z"
   */
  startDate: string;
  /**
   * End date for chart data
   * @format date-time
   * @example "2024-12-31T23:59:59Z"
   */
  endDate: string;
  /**
   * Optional standard ID to filter results
   * @maxLength 50
   * @example "STD-001"
   */
  standardId?: string;
  /**
   * Element to analyze (defaults to Au - Gold)
   * @maxLength 50
   * @default "Au"
   * @example "Au"
   */
  element?: string;
  /**
   * Laboratory code to filter results
   * @maxLength 20
   * @example "LAB-01"
   */
  labCode?: string;
}

export interface ShewhartChartDataDto {
  /**
   * Date and time of the sample
   * @format date-time
   * @example "2024-06-15T10:30:00Z"
   */
  sampleDate?: string;
  /**
   * Standard reference ID
   * @example "STD-001"
   */
  standardId?: string;
  /**
   * Element being analyzed
   * @example "Au"
   */
  element?: string;
  /**
   * Measured value for the element
   * @example 5.42
   */
  measuredValue?: number;
  /**
   * Expected (certified) value for the standard
   * @example 5.5
   */
  expectedValue?: number;
  /**
   * Upper control limit (UCL) - 3 standard deviations above mean
   * @example 6.2
   */
  upperControlLimit?: number;
  /**
   * Upper warning limit (UWL) - 2 standard deviations above mean
   * @example 5.9
   */
  upperWarningLimit?: number;
  /**
   * Lower warning limit (LWL) - 2 standard deviations below mean
   * @example 5.1
   */
  lowerWarningLimit?: number;
  /**
   * Lower control limit (LCL) - 3 standard deviations below mean
   * @example 4.8
   */
  lowerControlLimit?: number;
  /**
   * Laboratory code
   * @example "LAB-01"
   */
  labCode?: string;
  /**
   * Batch number
   * @example "BATCH-2024-001"
   */
  batchNumber?: string;
  /**
   * Control status: In Control, Warning, Out of Control
   * @example "In Control"
   */
  controlStatus?: string;
}

export interface DuplicateCorrelationDataDto {
  /**
   * Element being analyzed
   * @example "Au"
   */
  element?: string;
  /**
   * Original sample value
   * @example 3.45
   */
  originalValue?: number;
  /**
   * Duplicate sample value
   * @example 3.52
   */
  duplicateValue?: number;
  /**
   * Absolute difference between original and duplicate
   * @example 0.07
   */
  absoluteDifference?: number;
  /**
   * Relative difference as percentage
   * @example 2.03
   */
  relativeDifference?: number;
  /**
   * Average of original and duplicate values
   * @example 3.485
   */
  averageValue?: number;
  /**
   * Sample identifier
   * @example "SAMPLE-001"
   */
  sampleId?: string;
  /**
   * Duplicate sample identifier
   * @example "SAMPLE-001-DUP"
   */
  duplicateId?: string;
  /**
   * Laboratory code
   * @example "LAB-01"
   */
  labCode?: string;
  /**
   * Date and time of the sample
   * @format date-time
   * @example "2024-06-15T10:30:00Z"
   */
  sampleDate?: string;
  /**
   * Precision status: Acceptable, Warning, Failed
   * @example "Acceptable"
   */
  precisionStatus?: string;
}

export interface BiasTrendDataDto {
  /**
   * Year-month of the data point
   * @example "2024-06"
   */
  yearMonth?: string;
  /**
   * Laboratory code
   * @example "LAB-01"
   */
  labCode?: string;
  /**
   * Element being analyzed
   * @example "Au"
   */
  element?: string;
  /**
   * Average bias for the month (measured - expected)
   * @example -0.05
   */
  averageBias?: number;
  /**
   * Standard deviation of bias values
   * @example 0.12
   */
  standardDeviation?: number;
  /**
   * Number of samples used in calculation
   * @example 45
   */
  sampleCount?: number;
  /**
   * Average percent bias ((measured - expected) / expected * 100)
   * @example -0.91
   */
  averagePercentBias?: number;
  /**
   * Minimum bias value for the period
   * @example -0.35
   */
  minBias?: number;
  /**
   * Maximum bias value for the period
   * @example 0.25
   */
  maxBias?: number;
  /**
   * Standard reference ID used for bias calculation
   * @example "STD-001"
   */
  standardId?: string;
  /**
   * Bias status: Acceptable, Warning, Unacceptable
   * @example "Acceptable"
   */
  biasStatus?: string;
}

export interface SpGetGlobalChartsResponseDto {
  /**
   * Shewhart control chart data (Result Set 1)
   * @example [{"sampleDate":"2024-06-15T10:30:00Z","standardId":"STD-001","element":"Au","measuredValue":5.42,"expectedValue":5.5,"upperControlLimit":6.2,"upperWarningLimit":5.9,"lowerWarningLimit":5.1,"lowerControlLimit":4.8,"labCode":"LAB-01","batchNumber":"BATCH-2024-001","controlStatus":"In Control"}]
   */
  shewhartChartData: ShewhartChartDataDto[];
  /**
   * Duplicate correlation scatter plot data (Result Set 2)
   * @example [{"element":"Au","originalValue":3.45,"duplicateValue":3.52,"absoluteDifference":0.07,"relativeDifference":2.03,"averageValue":3.485,"sampleId":"SAMPLE-001","duplicateId":"SAMPLE-001-DUP","labCode":"LAB-01","sampleDate":"2024-06-15T10:30:00Z","precisionStatus":"Acceptable"}]
   */
  duplicateCorrelationData: DuplicateCorrelationDataDto[];
  /**
   * Monthly bias trend data by laboratory (Result Set 3)
   * @example [{"yearMonth":"2024-06","labCode":"LAB-01","element":"Au","averageBias":-0.05,"standardDeviation":0.12,"sampleCount":45,"averagePercentBias":-0.91,"minBias":-0.35,"maxBias":0.25,"standardId":"STD-001","biasStatus":"Acceptable"}]
   */
  biasTrendData: BiasTrendDataDto[];
}

export interface GenerateDispatchNumberRequestDto {
  /**
   * Laboratory code for dispatch number generation
   * @maxLength 50
   * @example "ALS"
   */
  labCode: string;
}

export interface GenerateDispatchNumberResponseDto {
  /**
   * Generated dispatch number in format: {LabCode}_{Year}_{SequenceNo}
   * @example "ALS_2025_0001"
   */
  dispatchNumber: string;
}

export interface CreateLabDispatchRequestDto {
  /**
   * Unique identifier for the lab dispatch
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  labDispatchId: string;
  /**
   * Organization code
   * @maxLength 30
   * @example "B2GOLD"
   */
  organization: string;
  /**
   * Collar/Drill hole unique identifier
   * @format uuid
   * @example "660e8400-e29b-41d4-a716-446655440001"
   */
  collarId: string;
  /**
   * Drill hole name
   * @maxLength 100
   * @example "FDH-001"
   */
  holeNm: string;
  /**
   * Project name
   * @maxLength 100
   * @example "Fekola North"
   */
  project: string;
  /**
   * Laboratory code
   * @maxLength 50
   * @example "ALS"
   */
  labCode: string;
  /**
   * Dispatch date (ISO 8601 format)
   * @format date
   * @example "2025-02-01"
   */
  dispatchedDt: string;
  /**
   * Name of person submitting the dispatch
   * @maxLength 100
   * @example "John Smith"
   */
  submittedBy: string;
  /**
   * Name of person authorizing the dispatch
   * @maxLength 100
   * @example "Jane Doe"
   */
  authorizedByName: string;
  /**
   * Username of person creating the dispatch
   * @maxLength 50
   * @example "jsmith"
   */
  createdBy: string;
}

export interface CreateLabDispatchResponseDto {
  /**
   * Auto-generated dispatch number in format: {LabCode}_{Year}_{SequenceNo}
   * @example "ALS_2025_0001"
   */
  dispatchNumber: string;
  /**
   * Row version for optimistic concurrency control (base64 encoded)
   * @example "AAAAAAAAB9E="
   */
  rowVersion: string;
  /**
   * Lab dispatch ID (echoed from request)
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  labDispatchId: string;
}

export interface GetLabDispatchByCollarRequestDto {
  /**
   * Collar/Drill hole unique identifier
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  collarId: string;
  /**
   * Organization code
   * @maxLength 30
   * @example "B2GOLD"
   */
  organization: string;
}

export interface SpGetLabDispatchByCollar {
  ActiveInd: boolean;
  AuthorizedByName: string;
  AuthorizedBySignature?: string;
  CertificateEmail?: string;
  CertificateFax?: string;
  CertificateInd: boolean;
  ClientCode?: string;
  CollarId: string;
  CopyToAddressLine1?: string;
  CopyToAddressLine2?: string;
  CopyToName?: string;
  CourierName?: string;
  CreatedBy: string;
  /** @format date-time */
  CreatedOnDt: string;
  /** @format date-time */
  DateReceived?: string;
  /** @format date-time */
  DispatchedDt: string;
  DispatchNumber: string;
  DispatchStatus: string;
  ElementsOrMethods?: string;
  EmailAddress?: string;
  EmailNotificationInd: boolean;
  FaxNumber?: string;
  HoleNm: string;
  InvoiceToAddressLine1?: string;
  InvoiceToAddressLine2?: string;
  InvoiceToName?: string;
  LabCode: string;
  LabDispatchId: string;
  LabReceivedBy?: string;
  /** @format date-time */
  LabReceivedDt?: string;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  OrderNo?: string;
  Organization: string;
  Priority?: string;
  Project?: string;
  PulpDiscardAfter90Days: boolean;
  PulpPaidStorageAfter90Days: boolean;
  PulpReturnAfter90Days: boolean;
  PulpReturnInd: boolean;
  QuoteNo?: string;
  RejectDiscardAfter90Days: boolean;
  RejectPaidStorageAfter90Days: boolean;
  RejectReturnAfter90Days: boolean;
  RejectReturnInd: boolean;
  ReportIncludeInd: boolean;
  ReturnAddressLine1?: string;
  ReturnAddressLine2?: string;
  ReturnAddressLine3?: string;
  rv: string;
  SamplesJson?: string;
  SampleTypeDrillCore: boolean;
  SampleTypeOther?: string;
  SampleTypePercussion: boolean;
  SampleTypeRock: boolean;
  SampleTypeSediment: boolean;
  SampleTypeSoil: boolean;
  SpecialInstructions?: string;
  SubmittedBy: string;
  SupersededById?: string;
  TotalSampleCount: number;
  TotalWeight?: number;
  ValidationErrors?: string;
  ValidationStatus: number;
  WaybillNo?: string;
  WebNotificationInd: boolean;
  WorkorderNo?: string;
}

export interface UpdateLabDispatchStatusRequestDto {
  /**
   * Lab dispatch ID
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  labDispatchId: string;
  /**
   * New status for the dispatch
   * @example "Received"
   */
  newStatus: UpdateLabDispatchStatusRequestDtoNewStatusEnum;
  /**
   * Username of person updating the status
   * @maxLength 50
   * @example "jsmith"
   */
  modifiedBy: string;
  /**
   * Current row version for optimistic concurrency control (base64 encoded)
   * @example "AAAAAAAAB9E="
   */
  rowVersion: string;
}

export interface UpdateLabDispatchStatusResponseDto {
  /**
   * New row version after update (base64 encoded)
   * @example "AAAAAAAAB9F="
   */
  newRowVersion: string;
  /**
   * Updated status (echoed from request)
   * @example "Received"
   */
  status: UpdateLabDispatchStatusResponseDtoStatusEnum;
  /**
   * Lab dispatch ID (echoed from request)
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  labDispatchId: string;
}

export interface DeleteLabDispatchRequestDto {
  /**
   * Lab dispatch ID to delete
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  labDispatchId: string;
  /**
   * Username of person deleting the dispatch
   * @maxLength 50
   * @example "jsmith"
   */
  modifiedBy: string;
  /**
   * Current row version for optimistic concurrency control (base64 encoded)
   * @example "AAAAAAAAB9E="
   */
  rowVersion: string;
}

export interface GetSamplesForDispatchRequestDto {
  /**
   * Collar/Drill hole unique identifier
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  collarId: string;
  /**
   * Organization code
   * @maxLength 30
   * @example "B2GOLD"
   */
  organization: string;
  /**
   * Include samples that have already been dispatched
   * @default false
   * @example false
   */
  includeAlreadyDispatched?: boolean;
}

export interface SpGetSamplesForDispatch {
  ActiveInd: boolean;
  AssayDispatchGroup?: string;
  AttributeGroup?: string;
  ChkType?: string;
  CollarId?: string;
  Comments?: string;
  Contamination?: string;
  CreatedBy: string;
  /** @format date-time */
  CreatedOnDt: string;
  DepthFrom?: number;
  DepthTo?: number;
  DispatchCount: number;
  DryFieldSampleWeight?: number;
  DupSpWeight?: string;
  Entity2Id?: string;
  EntityId?: string;
  EntityTypeId?: number;
  FieldSampleWeight?: number;
  Grid?: string;
  HasDuplicate?: boolean;
  IntervalLength?: number;
  IsLab: boolean;
  jsonData?: string;
  LabSpWeight?: number;
  /** @format date-time */
  LastDispatchedDt?: string;
  LastDispatchNumber?: string;
  LastLabDispatchId?: string;
  LoggedBy?: string;
  LogSpWeight?: number;
  ModifiedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  Organization: string;
  OriginalSampleId?: string;
  OriginalSampleNm?: string;
  Priority?: number;
  QuartzFlush?: boolean;
  ReportIncludeInd: boolean;
  RodNo?: number;
  rv: string;
  Sample_Recovery_pct?: number;
  SampleAreaUnitCode?: string;
  SampleClassification?: string;
  SampleCondition?: string;
  SampledBy?: string;
  /** @format date-time */
  SampledDt?: string;
  SampleId: string;
  SampleMethod?: string;
  SampleNm: string;
  SampleRecovery_Pct?: number;
  SampleRegisterRowStatus: number;
  SampleType?: string;
  SampleWeight?: number;
  SampleWeightUnitCode?: string;
  Shift?: string;
  SourceTable?: string;
  StandardId?: string;
  SubjectiveRecovery?: string;
  Superseded?: boolean;
  SupersededById?: string;
  uiAllSamplesId: string;
  ValidationErrors?: string;
  ValidationStatus: number;
  WitSpWeight?: number;
}

export interface AddSamplesToDispatchRequestDto {
  /**
   * Lab dispatch ID to add samples to
   * @format uuid
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  labDispatchId: string;
  /**
   * Comma-separated list of sample IDs (UUIDs)
   * @maxLength 8000
   * @pattern /^[a-fA-F0-9-]+(,[a-fA-F0-9-]+)*$/
   * @example "660e8400-e29b-41d4-a716-446655440001,770e8400-e29b-41d4-a716-446655440002,880e8400-e29b-41d4-a716-446655440003"
   */
  sampleIds: string;
  /**
   * Username of person adding the samples
   * @maxLength 50
   * @example "jsmith"
   */
  createdBy: string;
}

export interface CreateApplicationLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ApplicationLogId?: number;
  Application?: string;
  Environment?: string;
  ExceptionMessage?: string;
  Host?: string;
  /** @format date-time */
  LogDt?: string;
  LogLevel?: string;
  Message?: string;
  Payload?: string;
  RequestId?: string;
  Source?: string;
  StackTrace?: string;
  UserNm?: string;
}

export interface ApplicationLog {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ApplicationLogId: number;
  Application?: string;
  Environment?: string;
  ExceptionMessage?: string;
  Host?: string;
  /** @format date-time */
  LogDt: string;
  LogLevel: string;
  Message: string;
  Payload?: string;
  RequestId?: string;
  Source?: string;
  StackTrace?: string;
  UserNm?: string;
}

export interface UpdateApplicationLogDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ApplicationLogId?: number;
  Application?: string;
  Environment?: string;
  ExceptionMessage?: string;
  Host?: string;
  /** @format date-time */
  LogDt?: string;
  LogLevel?: string;
  Message?: string;
  Payload?: string;
  RequestId?: string;
  Source?: string;
  StackTrace?: string;
  UserNm?: string;
}

export interface CreateConfigDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ConfigId?: string;
  ActiveInd?: boolean;
  ConfigTypeCd?: string;
  ConfigTypeValue?: string;
  MineId?: number;
}

export interface Config {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  ConfigId: string;
  ActiveInd: boolean;
  ConfigTypeCd: string;
  ConfigTypeValue: string;
  MineId?: number;
}

export interface UpdateConfigDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  ConfigId?: string;
  ActiveInd?: boolean;
  ConfigTypeCd?: string;
  ConfigTypeValue?: string;
  MineId?: number;
}

export interface TableInfoDto {
  /**
   * Entity/table name
   * @example "Collar"
   */
  name: string;
  /**
   * Database schema
   * @example "DrillHole"
   */
  schema: string;
  /**
   * Primary key column name
   * @example "CollarId"
   */
  primaryKey: string;
  /**
   * Number of columns in the entity
   * @example 45
   */
  columnCount: number;
  /**
   * Whether entity has CollarId column
   * @example true
   */
  hasCollarId?: boolean;
}

export interface RegisteredTablesResponseDto {
  /** Array of registered table metadata */
  tables: TableInfoDto[];
  /**
   * Total number of registered tables
   * @example 156
   */
  totalCount: number;
}

export interface BulkUpsertDynamicDto {
  /**
   * Array of records to upsert. Each record is a key-value map.
   * @example [{"SurveyLogId":"id-1","Depth":10,"Dip":-60},{"Depth":20,"Dip":-55}]
   */
  records: any[];
  /**
   * Name of the primary key column. Auto-detected from metadata if not provided.
   * @example "SurveyLogId"
   */
  primaryKeyColumn?: string;
}

export interface UpdateDynamicRecordDto {
  /**
   * Entity data as key-value pairs. Include rv for optimistic concurrency.
   * @example {"HoleType":"RC","Depth":200,"rv":"AAAAAB4GAAA="}
   */
  data: object;
}

export interface CreateDynamicRecordDto {
  /**
   * Entity data as key-value pairs. Keys must match entity column names.
   * @example {"CollarId":"abc-123","HoleType":"DD","Depth":150.5}
   */
  data: object;
}

export interface CreateLookUpNormalizationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LookUpNormalizationId?: string;
  ActiveInd?: boolean;
  CanonicalTerm?: string;
  Domain?: string;
  IsDefaultInd?: boolean;
  MatchPriority?: number;
  MatchType?: string;
  Organization?: string;
  SortOrder?: number;
  VariantTerm?: string;
}

export interface LookUpNormalization {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  LookUpNormalizationId: string;
  ActiveInd: boolean;
  CanonicalTerm: string;
  Domain?: string;
  IsDefaultInd: boolean;
  MatchPriority?: number;
  MatchType?: string;
  Organization?: string;
  SortOrder: number;
  VariantTerm: string;
}

export interface UpdateLookUpNormalizationDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  LookUpNormalizationId?: string;
  ActiveInd?: boolean;
  CanonicalTerm?: string;
  Domain?: string;
  IsDefaultInd?: boolean;
  MatchPriority?: number;
  MatchType?: string;
  Organization?: string;
  SortOrder?: number;
  VariantTerm?: string;
}

export interface CreatePickListDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PickListId?: string;
  ActiveInd?: boolean;
  Description?: string;
  PickListIndex?: number;
  PickListName?: string;
}

export interface PickListValue {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  PickListValueId: string;
  ActiveInd: boolean;
  LookupId: string;
  LookupType: string;
  PickListId: string;
  pickList: PickList;
}

export interface PickList {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  PickListId: string;
  ActiveInd: boolean;
  Description?: string;
  PickListIndex: number;
  PickListName: string;
  pickListUsers: PickListUser[];
  pickListValues: PickListValue[];
}

export interface PickListUser {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  PickListUserId: string;
  ActiveInd: boolean;
  PickListId: string;
  PickListType: string;
  PickListTypeValue: string;
  pickList: PickList;
}

export interface UpdatePickListDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PickListId?: string;
  ActiveInd?: boolean;
  Description?: string;
  PickListIndex?: number;
  PickListName?: string;
  pickListUsers?: PickListUser[];
  pickListValues?: PickListValue[];
}

export interface CreatePickListUserDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PickListUserId?: string;
  ActiveInd?: boolean;
  PickListId?: string;
  PickListType?: string;
  PickListTypeValue?: string;
}

export interface UpdatePickListUserDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PickListUserId?: string;
  ActiveInd?: boolean;
  PickListId?: string;
  PickListType?: string;
  PickListTypeValue?: string;
  pickList?: PickList;
}

export interface CreatePickListValueDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PickListValueId?: string;
  ActiveInd?: boolean;
  LookupId?: string;
  LookupType?: string;
  PickListId?: string;
}

export interface UpdatePickListValueDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  PickListValueId?: string;
  ActiveInd?: boolean;
  LookupId?: string;
  LookupType?: string;
  PickListId?: string;
  pickList?: PickList;
}

export interface CreateTemplateDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  TemplateId?: string;
  ActiveInd?: boolean;
  Description?: string;
  EnitiyTypeId?: number;
  FileName?: string;
  JsonData?: string;
  Organization?: string;
  TemplateNm?: string;
  TemplateType?: string;
}

export interface Template {
  rv: string;
  /** @format date-time */
  CreatedOnDt: string;
  CreatedBy: string;
  /** @format date-time */
  ModifiedOnDt: string;
  ModifiedBy: string;
  TemplateId: string;
  ActiveInd: boolean;
  Description?: string;
  EnitiyTypeId?: number;
  FileName?: string;
  JsonData?: string;
  Organization: string;
  TemplateNm?: string;
  TemplateType?: string;
}

export interface UpdateTemplateDto {
  rv?: string;
  /** @format date-time */
  CreatedOnDt?: string;
  CreatedBy?: string;
  /** @format date-time */
  ModifiedOnDt?: string;
  ModifiedBy?: string;
  TemplateId?: string;
  ActiveInd?: boolean;
  Description?: string;
  EnitiyTypeId?: number;
  FileName?: string;
  JsonData?: string;
  Organization?: string;
  TemplateNm?: string;
  TemplateType?: string;
}

export type UiDrillPlanBaseValidationStatusEnum = 0 | 1 | 2;

export type UiDrillPlanBaseRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type UiDrillPlanValidationStatusEnum = 0 | 1 | 2;

export type UiDrillPlanRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type AllSamplesValidationStatusEnum = 0 | 1 | 2;

export type AllSamplesRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type UpdateAllSamplesDtoValidationStatusEnum = 0 | 1 | 2;

export type UpdateAllSamplesDtoRowStatusEnum = 0 | 1 | 2 | 3 | 4;

/**
 * Change type: 1=CREATE, 2=UPDATE, 3=DELETE
 * @example 2
 */
export type DexieChangeDtoTypeEnum = 1 | 2 | 3;

export type CreateVwDrillPlanDtoRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type VwDrillPlanRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type UpdateVwDrillPlanDtoRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type CreateUiAllSamplesDtoValidationStatusEnum = 0 | 1 | 2;

export type CreateUiAllSamplesDtoRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type UiAllSamplesValidationStatusEnum = 0 | 1 | 2;

export type UiAllSamplesRowStatusEnum = 0 | 1 | 2 | 3 | 4;

export type UpdateUiAllSamplesDtoValidationStatusEnum = 0 | 1 | 2;

export type UpdateUiAllSamplesDtoRowStatusEnum = 0 | 1 | 2 | 3 | 4;

/**
 * QC type filter
 * @maxLength 50
 * @example "STD"
 */
export type SpGlobalDashboardRequestDtoQcTypeEnum = "STD" | "BLK" | "DUP";

/**
 * Aggregation level for time series data
 * @default "DAILY"
 * @example "DAILY"
 */
export type SpGlobalDashboardRequestDtoAggregationLevelEnum =
  | "DAILY"
  | "WEEKLY"
  | "MONTHLY"
  | "BATCH";

/**
 * QC sample type
 * @example "STD"
 */
export type TimeSeriesDataDtoQcTypeEnum = "STD" | "BLK" | "DUP";

/**
 * New status for the dispatch
 * @example "Received"
 */
export type UpdateLabDispatchStatusRequestDtoNewStatusEnum =
  | "Draft"
  | "Submitted"
  | "Received"
  | "Cancelled"
  | "Complete";

/**
 * Updated status (echoed from request)
 * @example "Received"
 */
export type UpdateLabDispatchStatusResponseDtoStatusEnum =
  | "Draft"
  | "Submitted"
  | "Received"
  | "Cancelled"
  | "Complete";

export type UserControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HoleNmPrefixControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type OrganizationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PhaseControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PitControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ProjectControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ProspectControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SectionControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SubTargetControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TargetControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TenementControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ZoneControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CollarControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LoggingEventControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CollarCoordinateSurveyLogControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type CollarHistoryControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CommentControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CycloneCleaningControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CycloneCleaningLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillMethodControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillMethodLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HoleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HoleNameControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MetaDataControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MetaDataLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RigSetupControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SectionVersionControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SurveyControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SurveyLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SurveyLogControllerFindAllAuditLogsParamsOrderEnum = "ASC" | "DESC";

export type ValidationErrorControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillPatternControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillPlanControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillPlanStatusHistoryControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type DrillProgramControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeologyCombinedControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeologyCombinedLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ShearControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ShearLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructureControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructureLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructurePtLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CoreRecoveryRunControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CoreRecoveryRunLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type FractureCountControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type FractureCountLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MagSusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MagSusLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RockMechanicControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RockMechanicLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RockQualityDesignationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type RockQualityDesignationLogControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type SpecificGravityPtControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SpecificGravityPtLogControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type LabDispatchControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PtSampleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PtSampleQcControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleDispatchControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleIndexControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleQcControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleRegisterControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StandardSampleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StandardSampleQcControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type XrfSampleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type XrfSampleQcControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type XrfStandardSampleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SamplesAllControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type NotificationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

/** @example "healthy" */
export type SyncRvControllerHealthStatusEnum = "healthy" | "warning" | "error";

export type AltCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AltIntControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AltStyleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ApprovalStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayClassificationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type AssayDispatchGroupControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AutoAssayActionTypesControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type AutoAssayImportRuleTypesControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type AutoAssayQaqcTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type BackfillControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type BitTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CasingControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CasingClassControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CasingSizeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ClastCompControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ClastDistributionControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CodingSystemControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CollarTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ColourCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ColourToneControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CompanyControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CompanyTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CompgrpControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ConsignmentDepotControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ContactRelationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ContaminationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ContractActivityLogStatusControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type ContractItemClassificationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type ContractTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CoordinateTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CoreDiameterControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CoreQualityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CostCodeReportTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CostCodesControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CountryControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type CurrencyCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DepartmentControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DispatchPrefixControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DispatchPulpStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DispatchStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DomainCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DownHoleSurveyMethodControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type DrillPatternCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillPatternTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillPlanStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillSizeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DrillTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type EntityTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type EventCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type FacingDirectionControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type FailureTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type FaultIdControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type FractureCountAlignmentControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type FractureCountEmboitementControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type FractureCountLineQualityControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type FractureStyleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeomorphologyControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotFfRatingControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotHardnessControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotIrsRatingControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotJaControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotJnControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotJrControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotJwControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotMacroRoughnessControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotMatrixControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotMicroRoughnessControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotPersistenceControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotRockMassDomainControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotRockStrengthFailureModeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type GeotRockStrengthPostTestConditionControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type GeotRockSupportControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotSrfControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotStrengthControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GeotStrengthFailureModeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type GeotStrengthTestTypeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type GlvcControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type Glvc3TSourceControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GridControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type GroundWaterIndicationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type GroutTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HoleDiameterControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HolePurposeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HolePurposeDetailControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HoleStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type HoleTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type IncidentActionControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type IncidentSeverityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type IncidentTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type InstrumentControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type InstrumentTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type IntactRockStrengthControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type IntensityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type KinematicIndicatorControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LeaseStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LineamentTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LithGrainsizeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LithologyControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LithRegOvptControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LithTextureControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LodeCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LoggingEventTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MachineryControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MachineryClassificationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type MachineryStatusClassificationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type MagIntControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MagSusFactorControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MapSheetControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MapSurfaceControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MatrixCompControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MeetingTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MeshSizeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MetamorphicGradeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MinCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MinIntControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MinPotentialControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MinStyleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MonthsControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type MovementSenseControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type OpenJointSetsControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type OrientationPositionControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type OrientationQualityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type OrientationTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type OxidationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type OxidationStyleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ParageneticStageControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ParentCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PersonControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PersonTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PetrologyTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PhotoClassificationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type PhotoLocationTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PhotoTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PlugMaterialControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ProgramCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ProgramTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ProtolithCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ProvenanceControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PtSiteTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcGradeRangeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RegionControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RelogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ReportingClassificationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type ReportingDatePeriodControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type ReportingTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RigTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RockMassFabricControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type RowStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleClassificationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type SampleConditionControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleMethodControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SamplePackingTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleTestTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SampleTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SgDryMethodControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SgMethodControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ShearAspectControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ShiftControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SiteMonitoringTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SitePrepControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SoilHorizonControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StandardSampleSourceTypeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type StorageActivityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StorageLocationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StratigraphyControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructAngleSetControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructClassControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructContinuityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructFillTextureControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructFillThicknessControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type StructFillTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructLineationTypeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type StructPlaneTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructPtMethodControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructPtQualityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructRoughnessControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructShapeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructSpacingControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type StructWallContactTypeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type StructWallRockCompetencyControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type StructZoneControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SubjRecControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SurveyMethodControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SurveyReliabilityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SynchStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TargetCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TargetTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TaskPriorityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TaskStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TaskTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TenementStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TerrainControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type UnitsControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type UnitTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type UserStatusTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ValidationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VegetationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VeinCodeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VeinStyleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VeinTextureControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VergenceControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type WaterIntersectionTypeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type WaterQualityControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type WeatheringControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type WeathStyleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type XrfBagTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type YoungingIndicatorControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayBatchControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayBatchDetailControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayBatchStatusControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayBatchStatusLogControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type AssayElementControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayElementGroupControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayLabControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayLabElementAliasControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type AssayLabMethodControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayMethodGenericControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcAnalysisTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcClassificationControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcFilteredsetControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcGroupControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcInsertionRuleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcInsertionRuleStandardSequenceControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type QcReferenceControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcReferenceTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcReferenceValueControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcReferenceValueTypeControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type QcRuleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type QcStatisticalLimitsControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type QcTypeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type AssayControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PivotedAssayResultsControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type PivotedXrfResultControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type XrfControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type XrfHeaderControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VwQuickDrillPlanControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VwCollarControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VwQuickDrillHoleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type VwDrillPlanControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type UiDrillHoleControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type UiAllSamplesControllerFindAllParamsOrderEnum = "ASC" | "DESC";

/** @default "ASC" */
export type SpCalculateDuplicateRsdControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

/** @default "ASC" */
export type SpGetGradeRangeControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type SpGetHoleValidationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type SpGetHoleValidationEnhancedControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type ApplicationLogControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type ConfigControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type DynamicCrudControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type LookUpNormalizationControllerFindAllParamsOrderEnum =
  | "ASC"
  | "DESC";

export type PickListControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PickListUserControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type PickListValueControllerFindAllParamsOrderEnum = "ASC" | "DESC";

export type TemplateControllerFindAllParamsOrderEnum = "ASC" | "DESC";
