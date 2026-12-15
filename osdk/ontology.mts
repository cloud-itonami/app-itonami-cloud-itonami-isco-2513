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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2513 under ADR-2608130100 and ADR-0093.",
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

export const objWebMultimediaAdvisor = defineObject({
  apiName: "WebMultimediaAdvisor",
  displayName: "Web Multimedia Advisor",
  pluralDisplayName: "Web Multimedia Advisors",
  description: "The langgraph advisor node that evaluates incoming web-development requests and produces structured recommendations before governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestSummary: str(),
    confidenceScore: dbl(),
    recommendationText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWebMultimediaGovernor = defineObject({
  apiName: "WebMultimediaGovernor",
  displayName: "Web Multimedia Governor",
  pluralDisplayName: "Web Multimedia Governors",
  description: "The langgraph governor node that enforces hard invariants (license provenance, link integrity) and decides commit or hold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    invariantsChecked: int(),
    invariantsFailed: int(),
    humanApprovalRequired: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitedAsset = defineObject({
  apiName: "CitedAsset",
  displayName: "Cited Asset",
  pluralDisplayName: "Cited Assets",
  description: "An external or internal asset referenced in a web draft, requiring registered license provenance before use.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    licenseType: str(),
    licenseRegistered: bool(),
    sourceUrl: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWebDraft = defineObject({
  apiName: "WebDraft",
  displayName: "Web Draft",
  pluralDisplayName: "Web Drafts",
  description: "A draft web page or multimedia artifact under governance, containing internal links and cited assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftTitle: str(),
    pageCount: int(),
    internalLinkCount: int(),
    brokenLinkCount: int(),
    status: str(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing a governance decision or pipeline transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscooccupation = defineObject({
  apiName: "Iscooccupation",
  displayName: "ISCO Occupation",
  pluralDisplayName: "ISCO Occupations",
  description: "An ISCO-08 occupation reference record used to classify and govern the web-studio actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    occupationName: str(),
    occupationNameJa: str(),
    wave: int(),
    roboticsGate: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdvisorRecommendsForDraft = defineLink({
  apiName: "advisorRecommendsForDraft",
  one: {
    object: objWebMultimediaAdvisor,
    metadata: {
      apiName: "drafts",
      displayName: "drafts",
      pluralDisplayName: "drafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWebDraft,
    metadata: {
      apiName: "recommendingAdvisors",
      displayName: "recommendingAdvisors",
      pluralDisplayName: "recommendingAdvisors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecidesOnDraft = defineLink({
  apiName: "governorDecidesOnDraft",
  one: {
    object: objWebMultimediaGovernor,
    metadata: {
      apiName: "drafts",
      displayName: "drafts",
      pluralDisplayName: "drafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWebDraft,
    metadata: {
      apiName: "governingGovernors",
      displayName: "governingGovernors",
      pluralDisplayName: "governingGovernors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDraftCitesAsset = defineLink({
  apiName: "draftCitesAsset",
  one: {
    object: objWebDraft,
    metadata: {
      apiName: "citedAssets",
      displayName: "citedAssets",
      pluralDisplayName: "citedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitedAsset,
    metadata: {
      apiName: "citingDrafts",
      displayName: "citingDrafts",
      pluralDisplayName: "citingDrafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceEventRecordedInLedger = defineLink({
  apiName: "governanceEventRecordedInLedger",
  one: {
    object: objWebMultimediaGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingGovernors",
      displayName: "governingGovernors",
      pluralDisplayName: "governingGovernors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOccupationClassifiesGovernor = defineLink({
  apiName: "occupationClassifiesGovernor",
  one: {
    object: objIscooccupation,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWebMultimediaGovernor,
    metadata: {
      apiName: "classifyingOccupations",
      displayName: "classifyingOccupations",
      pluralDisplayName: "classifyingOccupations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAssetLicense = defineCreateObjectAction({
  objectType: objCitedAsset,
  apiName: "register-asset-license",
  displayName: "Register Asset License",
  description: "Registers a license for a cited asset, satisfying the license-provenance hard invariant. Without registration the asset is unusable at any confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    licenseType: reqStr(),
    licenseRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateDraftLinks = defineCreateObjectAction({
  objectType: objWebDraft,
  apiName: "validate-draft-links",
  displayName: "Validate Draft Internal Links",
  description: "Checks that every internal link in the draft targets a page within the same draft set. Broken links trigger a hold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    pageCount: reqInt(),
    internalLinkCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDraft = defineCreateObjectAction({
  objectType: objWebDraft,
  apiName: "commit-draft",
  displayName: "Commit Draft",
  description: "Transitions a draft from held status to committed, requiring all hard invariants to pass and human approval if triggered.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    pageCount: reqInt(),
    internalLinkCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldDraft = defineCreateObjectAction({
  objectType: objWebDraft,
  apiName: "hold-draft",
  displayName: "Hold Draft",
  description: "Places a draft on hold pending invariant remediation. The remedy is clearing the issue, not approving harder.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftTitle: reqStr(),
    pageCount: reqInt(),
    internalLinkCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends an immutable event record to the audit ledger for traceability of pipeline transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
