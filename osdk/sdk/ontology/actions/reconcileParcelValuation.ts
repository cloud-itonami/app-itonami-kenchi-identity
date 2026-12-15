import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileParcelValuation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parcelId: {
      displayName: 'ParcelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceAuthorityCount: {
      displayName: 'SourceAuthorityCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    valuationTimestamp: {
      displayName: 'ValuationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Reconcile disagreeing source valuations into a single reconciled estimate and mark the record as reconciled.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parcelId: ActionParam.PrimitiveType<'string'>;

    readonly sourceAuthorityCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly valuationTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconcile disagreeing source valuations into a single reconciled estimate and mark the record as reconciled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileParcelValuation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileParcelValuation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconcile disagreeing source valuations into a single reconciled estimate and mark the record as reconciled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"string">} parcelId
 * @param {ActionParam.PrimitiveType<"integer">} [sourceAuthorityCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} valuationTimestamp
 */
export interface reconcileParcelValuation extends ActionDefinition<reconcileParcelValuation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileParcelValuation';
    description: 'Reconcile disagreeing source valuations into a single reconciled estimate and mark the record as reconciled.';
    displayName: 'Reconcile Parcel Valuation';
    modifiedEntities: {
      ParcelValuation: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileParcelValuation.ParamsDefinition;
    rid: 'ri.action.reconcile-parcel-valuation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-parcel-valuation';

    signatures: reconcileParcelValuation.Signatures;
  };
  apiName: 'reconcileParcelValuation';
  type: 'action';
  unsanitizedApiName: 'reconcile-parcel-valuation';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileParcelValuation: reconcileParcelValuation = {
  apiName: 'reconcileParcelValuation',
  type: 'action',
  unsanitizedApiName: 'reconcile-parcel-valuation',
  osdkMetadata: $osdkMetadata,
};
