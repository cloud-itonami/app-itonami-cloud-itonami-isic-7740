import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7740 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLicenseRecord = defineObject({
  apiName: "LicenseRecord",
  displayName: "License Record",
  pluralDisplayName: "License Records",
  description: "A registered IP-portfolio or license-agreement record that must exist and be verified before any proposal can proceed through the governor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ipPortfolioRef: str(),
    licenseAgreementId: str(),
    registrationStatus: str(),
    isVerified: bool(),
    registeredAt: ts(),
    coverageScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeaseProposal = defineObject({
  apiName: "LeaseProposal",
  displayName: "Lease Proposal",
  pluralDisplayName: "Lease Proposals",
  description: "A proposal-op submitted by the coordination actor for governor review, covering one of the four allowlisted operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    effect: str(),
    submittedAt: ts(),
    contentPayload: str(),
    isFinalizing: bool(),
    targetLicenseRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The structured decision record produced by the Governor after evaluating a proposal through the three HARD checks and staged review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    licenseRecordVerified: bool(),
    effectIsValid: bool(),
    scopeExclusionPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoyaltyReport = defineObject({
  apiName: "RoyaltyReport",
  displayName: "Royalty Report",
  pluralDisplayName: "Royalty Reports",
  description: "A coordinated royalty-reporting artifact produced when the coordinate-royalty-reporting operation is committed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportingPeriod: str(),
    totalRoyaltyAmount: dbl(),
    generatedAt: ts(),
    isSubmitted: bool(),
    relatedLicenseRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInfringementConcern = defineObject({
  apiName: "InfringementConcern",
  displayName: "Infringement Concern",
  pluralDisplayName: "Infringement Concerns",
  description: "A flagged concern about potential IP infringement raised through the flag-infringement-concern operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernSeverity: str(),
    flaggedAt: ts(),
    affectedIpPortfolioRef: str(),
    isResolved: bool(),
    description: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewSchedule = defineObject({
  apiName: "ReviewSchedule",
  displayName: "Review Schedule",
  pluralDisplayName: "Review Schedules",
  description: "A scheduled review operation created when the schedule-review-operation proposal is committed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    reviewType: str(),
    isCompleted: bool(),
    relatedLicenseRecordId: str(),
    assignedReviewer: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalTargetsLicenseRecord = defineLink({
  apiName: "proposalTargetsLicenseRecord",
  one: {
    object: objLeaseProposal,
    metadata: {
      apiName: "targetedProposals",
      displayName: "targetedProposals",
      pluralDisplayName: "targetedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseRecord,
    metadata: {
      apiName: "targetingProposals",
      displayName: "targetingProposals",
      pluralDisplayName: "targetingProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionEvaluatesProposal = defineLink({
  apiName: "governorDecisionEvaluatesProposal",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "evaluatedProposals",
      displayName: "evaluatedProposals",
      pluralDisplayName: "evaluatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeaseProposal,
    metadata: {
      apiName: "evaluatingDecision",
      displayName: "evaluatingDecision",
      pluralDisplayName: "evaluatingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoyaltyReportCoversLicenseRecord = defineLink({
  apiName: "royaltyReportCoversLicenseRecord",
  one: {
    object: objRoyaltyReport,
    metadata: {
      apiName: "coveredByReports",
      displayName: "coveredByReports",
      pluralDisplayName: "coveredByReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseRecord,
    metadata: {
      apiName: "coveringReports",
      displayName: "coveringReports",
      pluralDisplayName: "coveringReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInfringementConcernAffectsPortfolio = defineLink({
  apiName: "infringementConcernAffectsPortfolio",
  one: {
    object: objInfringementConcern,
    metadata: {
      apiName: "relatedRecords",
      displayName: "relatedRecords",
      pluralDisplayName: "relatedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseRecord,
    metadata: {
      apiName: "affectingConcerns",
      displayName: "affectingConcerns",
      pluralDisplayName: "affectingConcerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewScheduleCoversLicenseRecord = defineLink({
  apiName: "reviewScheduleCoversLicenseRecord",
  one: {
    object: objReviewSchedule,
    metadata: {
      apiName: "coveredBySchedules",
      displayName: "coveredBySchedules",
      pluralDisplayName: "coveredBySchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseRecord,
    metadata: {
      apiName: "coveringSchedules",
      displayName: "coveringSchedules",
      pluralDisplayName: "coveringSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterLicenseRecord = defineCreateObjectAction({
  objectType: objLicenseRecord,
  apiName: "register-license-record",
  displayName: "Register License Record",
  description: "Registers a new IP-portfolio or license-agreement record in the store, making it available for governor verification checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ipPortfolioRef: reqStr(),
    licenseAgreementId: reqStr(),
    registrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitLeaseProposal = defineCreateObjectAction({
  objectType: objLeaseProposal,
  apiName: "submit-lease-proposal",
  displayName: "Submit Lease Proposal",
  description: "Submits a new proposal-op with effect :propose for governor review, targeting an existing verified license record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    effect: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Evaluates a submitted proposal against the three HARD governor checks and produces a commit, hold, or escalate decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateRoyaltyReport = defineCreateObjectAction({
  objectType: objRoyaltyReport,
  apiName: "generate-royalty-report",
  displayName: "Generate Royalty Report",
  description: "Generates a royalty report for a given reporting period linked to a verified license record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportingPeriod: reqStr(),
    totalRoyaltyAmount: reqDbl(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagInfringementConcern = defineCreateObjectAction({
  objectType: objInfringementConcern,
  apiName: "flag-infringement-concern",
  displayName: "Flag Infringement Concern",
  description: "Raises a new infringement concern against an IP portfolio, recording severity and description.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernSeverity: reqStr(),
    flaggedAt: reqTs(),
    affectedIpPortfolioRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleReviewOperation = defineCreateObjectAction({
  objectType: objReviewSchedule,
  apiName: "schedule-review-operation",
  displayName: "Schedule Review Operation",
  description: "Creates a scheduled review for a license record, specifying the review type and assigned reviewer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    reviewType: reqStr(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
