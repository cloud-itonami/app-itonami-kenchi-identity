import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishRegionReport {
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    medianValue: {
      displayName: 'MedianValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    parcelCount: {
      displayName: 'ParcelCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Mark a region report as published to the open ledger, making it publicly accessible.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly medianValue: ActionParam.PrimitiveType<'double'>;

    readonly parcelCount: ActionParam.PrimitiveType<'integer'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly reportTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a region report as published to the open ledger, making it publicly accessible.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishRegionReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishRegionReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a region report as published to the open ledger, making it publicly accessible.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"double">} medianValue
 * @param {ActionParam.PrimitiveType<"integer">} parcelCount
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishRegionReport extends ActionDefinition<publishRegionReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishRegionReport';
    description: 'Mark a region report as published to the open ledger, making it publicly accessible.';
    displayName: 'Publish Region Report';
    modifiedEntities: {
      RegionReport: {
        created: true;
        modified: false;
      };
    };
    parameters: publishRegionReport.ParamsDefinition;
    rid: 'ri.action.publish-region-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-region-report';

    signatures: publishRegionReport.Signatures;
  };
  apiName: 'publishRegionReport';
  type: 'action';
  unsanitizedApiName: 'publish-region-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishRegionReport: publishRegionReport = {
  apiName: 'publishRegionReport',
  type: 'action',
  unsanitizedApiName: 'publish-region-report',
  osdkMetadata: $osdkMetadata,
};
