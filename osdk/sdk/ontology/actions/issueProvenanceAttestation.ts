import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueProvenanceAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    chainDepth: {
      displayName: 'ChainDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didIdentifier: {
      displayName: 'DidIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signatureHash: {
      displayName: 'SignatureHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Create a new cryptographic attestation linking a valuation to its source authority via DID.
   */
  export interface Params {
    readonly attestationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly chainDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signatureHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new cryptographic attestation linking a valuation to its source authority via DID.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueProvenanceAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueProvenanceAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new cryptographic attestation linking a valuation to its source authority via DID.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} attestationTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [chainDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didIdentifier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} signatureHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueProvenanceAttestation extends ActionDefinition<issueProvenanceAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueProvenanceAttestation';
    description: 'Create a new cryptographic attestation linking a valuation to its source authority via DID.';
    displayName: 'Issue Provenance Attestation';
    modifiedEntities: {
      ProvenanceAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: issueProvenanceAttestation.ParamsDefinition;
    rid: 'ri.action.issue-provenance-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-provenance-attestation';

    signatures: issueProvenanceAttestation.Signatures;
  };
  apiName: 'issueProvenanceAttestation';
  type: 'action';
  unsanitizedApiName: 'issue-provenance-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueProvenanceAttestation: issueProvenanceAttestation = {
  apiName: 'issueProvenanceAttestation',
  type: 'action',
  unsanitizedApiName: 'issue-provenance-attestation',
  osdkMetadata: $osdkMetadata,
};
