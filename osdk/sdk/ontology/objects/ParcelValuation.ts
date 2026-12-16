import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProvenanceAttestation } from './ProvenanceAttestation.js';
import type { RegionReport } from './RegionReport.js';
import type { SourceLicense } from './SourceLicense.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ParcelValuation {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'parcelId'
    | 'reconciledValue'
    | 'reconciliationTimestamp'
    | 'repositoryAnchorId'
    | 'sourceCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'valuationDigest'
    | 'valuationId';

  export interface Links {
    readonly provenanceAttestations: ProvenanceAttestation.ObjectSet;
    readonly regionReport: $SingleLinkAccessor<RegionReport>;
    readonly sourceLicense: $SingleLinkAccessor<SourceLicense>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParcelId'
     */
    readonly parcelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReconciledValue'
     */
    readonly reconciledValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReconciliationTimestamp'
     */
    readonly reconciliationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCount'
     */
    readonly sourceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValuationDigest'
     */
    readonly valuationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValuationId'
     */
    readonly valuationId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ParcelValuation, ParcelValuation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ParcelValuation.Props = keyof ParcelValuation.Props,
  > = $Osdk.Instance<ParcelValuation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ParcelValuation.Props = keyof ParcelValuation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ParcelValuation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ParcelValuation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ParcelValuation.ObjectSet;
    props: ParcelValuation.Props;
    linksType: ParcelValuation.Links;
    strictProps: ParcelValuation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ParcelValuation';
    description: 'A reconciled valuation record for a single land parcel, derived from multiple open-authority measurements.';
    displayName: 'Parcel Valuation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      provenanceAttestations: $ObjectMetadata.Link<ProvenanceAttestation, true>;
      regionReport: $ObjectMetadata.Link<RegionReport, false>;
      sourceLicense: $ObjectMetadata.Link<SourceLicense, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParcelId'
       */
      parcelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconciledValue'
       */
      reconciledValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconciliationTimestamp'
       */
      reconciliationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCount'
       */
      sourceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValuationDigest'
       */
      valuationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValuationId'
       */
      valuationId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ParcelValuation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ParcelValuation = {
  type: 'object',
  apiName: 'ParcelValuation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ParcelValuation',
  },
} satisfies ParcelValuation & { internalDoNotUseMetadata: { rid: string } } as ParcelValuation;
