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
  description: "Common governed interface for cloud-itonami/app-itonami-kenchi-identity under ADR-2608130100 and ADR-0093.",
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

export const objParcelValuation = defineObject({
  apiName: "ParcelValuation",
  displayName: "Parcel Valuation Record",
  pluralDisplayName: "Parcel Valuation Records",
  description: "A measured valuation of a single real-estate parcel derived from one or more external market authorities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelId: str(),
    estimatedValue: dbl(),
    valuationTimestamp: ts(),
    isReconciled: bool(),
    sourceAuthorityCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceAttestation = defineObject({
  apiName: "ProvenanceAttestation",
  displayName: "Provenance Attestation",
  pluralDisplayName: "Provenance Attestations",
  description: "A cryptographically signed attestation recording the origin and lineage of a valuation result.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    attestationTimestamp: ts(),
    signatureHash: str(),
    isValid: bool(),
    chainDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionReport = defineObject({
  apiName: "RegionReport",
  displayName: "Region Report",
  pluralDisplayName: "Region Reports",
  description: "An aggregated valuation report covering a geographic region, reconciling multiple parcel valuations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    medianValue: dbl(),
    parcelCount: int(),
    reportTimestamp: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceLicense = defineObject({
  apiName: "SourceLicense",
  displayName: "Source License",
  pluralDisplayName: "Source Licenses",
  description: "A license record governing the use and redistribution terms of a valuation data source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    licenseType: str(),
    issuedTimestamp: ts(),
    allowsRedistribution: bool(),
    attributionRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityCell = defineObject({
  apiName: "IdentityCell",
  displayName: "Identity Cell",
  pluralDisplayName: "Identity Cells",
  description: "A state-machine cell within the kenchi identity graph governing actor permissions and lifecycle transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellPath: str(),
    currentState: str(),
    transitionCount: int(),
    lastTransitionTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoNode = defineObject({
  apiName: "MurakumoNode",
  displayName: "Murakumo Node",
  pluralDisplayName: "Murakumo Nodes",
  description: "A node in the Murakumo distributed computation graph that orchestrates valuation reconciliation across cells.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    computeWeight: dbl(),
    registeredTimestamp: ts(),
    isOnline: bool(),
    linkedCellCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParcelHasValuation = defineLink({
  apiName: "parcelHasValuation",
  one: {
    object: objParcelValuation,
    metadata: {
      apiName: "regionReports",
      displayName: "regionReports",
      pluralDisplayName: "regionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionReport,
    metadata: {
      apiName: "parcelValuations",
      displayName: "parcelValuations",
      pluralDisplayName: "parcelValuations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValuationAttestedBy = defineLink({
  apiName: "valuationAttestedBy",
  one: {
    object: objParcelValuation,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceAttestation,
    metadata: {
      apiName: "valuedParcel",
      displayName: "valuedParcel",
      pluralDisplayName: "valuedParcel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceGovernsLicense = defineLink({
  apiName: "sourceGovernsLicense",
  one: {
    object: objSourceLicense,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceAttestation,
    metadata: {
      apiName: "licensedSources",
      displayName: "licensedSources",
      pluralDisplayName: "licensedSources",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityCellOrchestratedBy = defineLink({
  apiName: "identityCellOrchestratedBy",
  one: {
    object: objIdentityCell,
    metadata: {
      apiName: "orchestratingNodes",
      displayName: "orchestratingNodes",
      pluralDisplayName: "orchestratingNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoNode,
    metadata: {
      apiName: "identityCells",
      displayName: "identityCells",
      pluralDisplayName: "identityCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoNodeCoversRegion = defineLink({
  apiName: "murakumoNodeCoversRegion",
  one: {
    object: objMurakumoNode,
    metadata: {
      apiName: "regionReports",
      displayName: "regionReports",
      pluralDisplayName: "regionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionReport,
    metadata: {
      apiName: "computingNodes",
      displayName: "computingNodes",
      pluralDisplayName: "computingNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionReconcileParcelValuation = defineCreateObjectAction({
  objectType: objParcelValuation,
  apiName: "reconcile-parcel-valuation",
  displayName: "Reconcile Parcel Valuation",
  description: "Reconcile disagreeing source valuations into a single reconciled estimate and mark the record as reconciled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelId: reqStr(),
    estimatedValue: reqDbl(),
    valuationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueProvenanceAttestation = defineCreateObjectAction({
  objectType: objProvenanceAttestation,
  apiName: "issue-provenance-attestation",
  displayName: "Issue Provenance Attestation",
  description: "Create a new cryptographic attestation linking a valuation to its source authority via DID.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    attestationTimestamp: reqTs(),
    signatureHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRegionReport = defineCreateObjectAction({
  objectType: objRegionReport,
  apiName: "publish-region-report",
  displayName: "Publish Region Report",
  description: "Mark a region report as published to the open ledger, making it publicly accessible.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    medianValue: reqDbl(),
    parcelCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionIdentityCell = defineCreateObjectAction({
  objectType: objIdentityCell,
  apiName: "transition-identity-cell",
  displayName: "Transition Identity Cell",
  description: "Advance an identity cell to its next state in the state machine, recording the transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellPath: reqStr(),
    currentState: reqStr(),
    transitionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMurakumoNode = defineCreateObjectAction({
  objectType: objMurakumoNode,
  apiName: "register-murakumo-node",
  displayName: "Register Murakumo Node",
  description: "Register a new computation node in the Murakumo graph with assigned compute weight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    computeWeight: reqDbl(),
    registeredTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
