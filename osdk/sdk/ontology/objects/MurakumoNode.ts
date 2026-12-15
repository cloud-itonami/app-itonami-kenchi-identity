import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IdentityCell } from './IdentityCell.js';
import type { RegionReport } from './RegionReport.js';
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

export namespace MurakumoNode {
  export type PropertyKeys =
    | 'computeWeight'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOnline'
    | 'linkedCellCount'
    | 'nodeName'
    | 'registeredTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly identityCells: $SingleLinkAccessor<IdentityCell>;
    readonly regionReports: RegionReport.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComputeWeight'
     */
    readonly computeWeight: $PropType['double'] | undefined;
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
     *   display name: 'IsOnline'
     */
    readonly isOnline: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedCellCount'
     */
    readonly linkedCellCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeName'
     */
    readonly nodeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredTimestamp'
     */
    readonly registeredTimestamp: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MurakumoNode, MurakumoNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoNode.Props = keyof MurakumoNode.Props,
  > = $Osdk.Instance<MurakumoNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoNode.Props = keyof MurakumoNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MurakumoNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MurakumoNode';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MurakumoNode.ObjectSet;
    props: MurakumoNode.Props;
    linksType: MurakumoNode.Links;
    strictProps: MurakumoNode.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MurakumoNode';
    description: 'A node in the Murakumo distributed computation graph that orchestrates valuation reconciliation across cells.';
    displayName: 'Murakumo Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      identityCells: $ObjectMetadata.Link<IdentityCell, false>;
      regionReports: $ObjectMetadata.Link<RegionReport, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComputeWeight'
       */
      computeWeight: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsOnline'
       */
      isOnline: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedCellCount'
       */
      linkedCellCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeName'
       */
      nodeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredTimestamp'
       */
      registeredTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.MurakumoNode';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MurakumoNode = {
  type: 'object',
  apiName: 'MurakumoNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MurakumoNode',
  },
} satisfies MurakumoNode & { internalDoNotUseMetadata: { rid: string } } as MurakumoNode;
