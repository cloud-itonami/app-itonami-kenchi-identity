import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMurakumoNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computeWeight: {
      displayName: 'ComputeWeight';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkedCellCount: {
      displayName: 'LinkedCellCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredTimestamp: {
      displayName: 'RegisteredTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new computation node in the Murakumo graph with assigned compute weight.
   */
  export interface Params {
    readonly computeWeight: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkedCellCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly registeredTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new computation node in the Murakumo graph with assigned compute weight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMurakumoNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMurakumoNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new computation node in the Murakumo graph with assigned compute weight.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} computeWeight
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"integer">} [linkedCellCount]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMurakumoNode extends ActionDefinition<registerMurakumoNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMurakumoNode';
    description: 'Register a new computation node in the Murakumo graph with assigned compute weight.';
    displayName: 'Register Murakumo Node';
    modifiedEntities: {
      MurakumoNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMurakumoNode.ParamsDefinition;
    rid: 'ri.action.register-murakumo-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-murakumo-node';

    signatures: registerMurakumoNode.Signatures;
  };
  apiName: 'registerMurakumoNode';
  type: 'action';
  unsanitizedApiName: 'register-murakumo-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMurakumoNode: registerMurakumoNode = {
  apiName: 'registerMurakumoNode',
  type: 'action',
  unsanitizedApiName: 'register-murakumo-node',
  osdkMetadata: $osdkMetadata,
};
