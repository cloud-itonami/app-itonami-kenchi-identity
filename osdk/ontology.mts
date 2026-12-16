import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIdentityCell = defineObject({
  apiName: "IdentityCell",
  displayName: "Identity Cell",
  pluralDisplayName: "Identity Cells",
  description: "A state-machine cell within the kenchi identity graph, governing lifecycle transitions of a sovereign identity artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellId: str(),
    currentState: str(),
    transitionCount: int(),
    lastTransitionAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoNode = defineObject({
  apiName: "MurakumoNode",
  displayName: "Murakumo Mesh Node",
  pluralDisplayName: "Murakumo Mesh Nodes",
  description: "A node in the Murakumo distributed mesh that participates in cross-realm identity attestation and georegistration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    meshAddress: str(),
    registrationTimestamp: ts(),
    heartbeatIntervalMs: int(),
    isOnline: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParcelValuation = defineObject({
  apiName: "ParcelValuation",
  displayName: "Parcel Valuation",
  pluralDisplayName: "Parcel Valuations",
  description: "A reconciled valuation record for a single land parcel, derived from multiple open-authority measurements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    valuationId: str(),
    parcelId: str(),
    reconciledValue: dbl(),
    sourceCount: int(),
    reconciliationTimestamp: ts(),
    valuationDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceAttestation = defineObject({
  apiName: "ProvenanceAttestation",
  displayName: "Provenance Attestation",
  pluralDisplayName: "Provenance Attestations",
  description: "A cryptographically signed attestation binding a valuation or report to its source authorities and measurement chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    issuerDid: str(),
    issuedAt: ts(),
    signatureDigest: str(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionReport = defineObject({
  apiName: "RegionReport",
  displayName: "Region Report",
  pluralDisplayName: "Region Reports",
  description: "An aggregated cadastral report covering a geographic region, summarizing parcel valuations and source coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    regionCode: str(),
    parcelCount: int(),
    medianValue: dbl(),
    publishedAt: ts(),
    coverageRatio: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceLicense = defineObject({
  apiName: "SourceLicense",
  displayName: "Source License",
  pluralDisplayName: "Source Licenses",
  description: "A license record governing the terms under which an open-authority data source may be ingested into the kenchi valuation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseId: str(),
    sourceAuthority: str(),
    licenseType: str(),
    grantedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIdentityCellHasMurakumoNode = defineLink({
  apiName: "identityCellHasMurakumoNode",
  one: {
    object: objIdentityCell,
    metadata: {
      apiName: "murakumoNodes",
      displayName: "murakumoNodes",
      pluralDisplayName: "murakumoNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoNode,
    metadata: {
      apiName: "identityCell",
      displayName: "identityCell",
      pluralDisplayName: "identityCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParcelValuationHasProvenanceAttestation = defineLink({
  apiName: "parcelValuationHasProvenanceAttestation",
  one: {
    object: objParcelValuation,
    metadata: {
      apiName: "provenanceAttestations",
      displayName: "provenanceAttestations",
      pluralDisplayName: "provenanceAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceAttestation,
    metadata: {
      apiName: "parcelValuation",
      displayName: "parcelValuation",
      pluralDisplayName: "parcelValuation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionReportCoversParcelValuations = defineLink({
  apiName: "regionReportCoversParcelValuations",
  one: {
    object: objRegionReport,
    metadata: {
      apiName: "parcelValuations",
      displayName: "parcelValuations",
      pluralDisplayName: "parcelValuations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParcelValuation,
    metadata: {
      apiName: "regionReport",
      displayName: "regionReport",
      pluralDisplayName: "regionReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceLicenseAuthorizesParcelValuation = defineLink({
  apiName: "sourceLicenseAuthorizesParcelValuation",
  one: {
    object: objSourceLicense,
    metadata: {
      apiName: "parcelValuations",
      displayName: "parcelValuations",
      pluralDisplayName: "parcelValuations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParcelValuation,
    metadata: {
      apiName: "sourceLicense",
      displayName: "sourceLicense",
      pluralDisplayName: "sourceLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoNodeAttestsProvenanceAttestation = defineLink({
  apiName: "murakumoNodeAttestsProvenanceAttestation",
  one: {
    object: objMurakumoNode,
    metadata: {
      apiName: "provenanceAttestations",
      displayName: "provenanceAttestations",
      pluralDisplayName: "provenanceAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceAttestation,
    metadata: {
      apiName: "murakumoNode",
      displayName: "murakumoNode",
      pluralDisplayName: "murakumoNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kenchiIdentityValuationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kenchiIdentityValuationGovernedRecords",
      displayName: "kenchiIdentityValuationGovernedRecords",
      pluralDisplayName: "kenchiIdentityValuationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kenchiIdentityValuationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kenchiIdentityValuationDomainItems",
      displayName: "kenchiIdentityValuationDomainItems",
      pluralDisplayName: "kenchiIdentityValuationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionTransitionIdentityCell = defineCreateObjectAction({
  objectType: objIdentityCell,
  apiName: "transition-identity-cell",
  displayName: "Transition Identity Cell",
  description: "Advance the identity cell state machine to the next permitted state, recording the transition timestamp and incrementing the transition count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellId: reqStr(),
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
  description: "Register a new mesh node into the Murakumo distributed identity mesh, assigning a mesh address and initial heartbeat interval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeId: reqStr(),
    meshAddress: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileParcelValuation = defineCreateObjectAction({
  objectType: objParcelValuation,
  apiName: "reconcile-parcel-valuation",
  displayName: "Reconcile Parcel Valuation",
  description: "Reconcile multiple open-authority source measurements into a single reconciled parcel value, computing the valuation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    valuationId: reqStr(),
    parcelId: reqStr(),
    reconciledValue: reqDbl(),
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
  description: "Issue a cryptographically signed provenance attestation binding a valuation or report to its measurement chain and source authorities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    issuerDid: reqStr(),
    issuedAt: reqTs(),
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
  description: "Publish a region report to the open ledger, computing coverage ratio and median value from constituent parcel valuations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    regionCode: reqStr(),
    parcelCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeSourceLicense = defineCreateObjectAction({
  objectType: objSourceLicense,
  apiName: "revoke-source-license",
  displayName: "Revoke Source License",
  description: "Revoke an active source license, halting further ingestion of data from the associated authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseId: reqStr(),
    sourceAuthority: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
