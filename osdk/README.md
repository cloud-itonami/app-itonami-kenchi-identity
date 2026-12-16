<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kenchi-identity — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kenchi-identity-v1`
- **Display Name**: Kenchi Identity & Valuation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kenchiIdentityValuationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kenchiIdentityValuationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IdentityCell` (PK: `entityId`) — A state-machine cell within the kenchi identity graph, governing lifecycle transitions of a sovereign identity artifact.
- `MurakumoNode` (PK: `entityId`) — A node in the Murakumo distributed mesh that participates in cross-realm identity attestation and georegistration.
- `ParcelValuation` (PK: `entityId`) — A reconciled valuation record for a single land parcel, derived from multiple open-authority measurements.
- `ProvenanceAttestation` (PK: `entityId`) — A cryptographically signed attestation binding a valuation or report to its source authorities and measurement chain.
- `RegionReport` (PK: `entityId`) — An aggregated cadastral report covering a geographic region, summarizing parcel valuations and source coverage.
- `SourceLicense` (PK: `entityId`) — A license record governing the terms under which an open-authority data source may be ingested into the kenchi valuation pipeline.
