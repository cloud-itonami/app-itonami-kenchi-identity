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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parcelId: {
      displayName: 'ParcelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reconciledValue: {
      displayName: 'ReconciledValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reconciliationTimestamp: {
      displayName: 'ReconciliationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceCount: {
      displayName: 'SourceCount';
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
    valuationDigest: {
      displayName: 'ValuationDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    valuationId: {
      displayName: 'ValuationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Reconcile multiple open-authority source measurements into a single reconciled parcel value, computing the valuation digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly parcelId: ActionParam.PrimitiveType<'string'>;

    readonly reconciledValue: ActionParam.PrimitiveType<'double'>;

    readonly reconciliationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly valuationDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly valuationId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconcile multiple open-authority source measurements into a single reconciled parcel value, computing the valuation digest.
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
 * Reconcile multiple open-authority source measurements into a single reconciled parcel value, computing the valuation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} parcelId
 * @param {ActionParam.PrimitiveType<"double">} reconciledValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [reconciliationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [sourceCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [valuationDigest]
 * @param {ActionParam.PrimitiveType<"string">} valuationId
 */
export interface reconcileParcelValuation extends ActionDefinition<reconcileParcelValuation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileParcelValuation';
    description: 'Reconcile multiple open-authority source measurements into a single reconciled parcel value, computing the valuation digest.';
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
