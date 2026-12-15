export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kenchi-identity" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kenchi-identity-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kenchivaluationidentity" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKenchiIdentity" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kenchi Cadastral Valuation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for worldwide real-estate valuation, provenance attestation, and identity governance across the kenchi cadastral survey substrate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kenchi-valuation-identity-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ParcelValuation": "entityId",
  "ProvenanceAttestation": "entityId",
  "RegionReport": "entityId",
  "SourceLicense": "entityId",
  "IdentityCell": "entityId",
  "MurakumoNode": "entityId"
} as const;
export const ACTION_BINDINGS = {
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
  "transition-identity-cell": {
    "objectType": "IdentityCell",
    "primaryKey": "entityId"
  },
  "register-murakumo-node": {
    "objectType": "MurakumoNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
