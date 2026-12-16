export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kenchi-identity" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kenchi-identity-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kenchiidentityvaluation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKenchiIdentity" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kenchi Identity & Valuation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Cadastral land-survey ontology that measures, reconciles, and provenance-stamps parcel valuations across open authorities while maintaining identity-cell state machines and Murakumo mesh-node registra" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kenchiIdentityValuationToRepositoryAnchor",
    "fromObject": "IdentityCell",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kenchiIdentityValuationToCanonicalParent",
    "fromObject": "IdentityCell",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/kenchi-identity-valuation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IdentityCell": "entityId",
  "MurakumoNode": "entityId",
  "ParcelValuation": "entityId",
  "ProvenanceAttestation": "entityId",
  "RegionReport": "entityId",
  "SourceLicense": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "transition-identity-cell": {
    "objectType": "IdentityCell",
    "primaryKey": "entityId"
  },
  "register-murakumo-node": {
    "objectType": "MurakumoNode",
    "primaryKey": "entityId"
  },
  "reconcile-parcel-valuation": {
    "objectType": "ParcelValuation",
    "primaryKey": "entityId"
  },
  "issue-provenance-attestation": {
    "objectType": "ProvenanceAttestation",
    "primaryKey": "entityId"
  },
  "publish-region-report": {
    "objectType": "RegionReport",
    "primaryKey": "entityId"
  },
  "revoke-source-license": {
    "objectType": "SourceLicense",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
