import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assertIdentityClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimObject: {
      displayName: 'ClaimObject';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    claimPredicate: {
      displayName: 'ClaimPredicate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimSubject: {
      displayName: 'ClaimSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimType: {
      displayName: 'ClaimType';
      multiplicity: false;
      nullable: false;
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
   * Record a new identity or provenance claim about the actor.
   */
  export interface Params {
    readonly claimObject?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimPredicate: ActionParam.PrimitiveType<'string'>;

    readonly claimSubject: ActionParam.PrimitiveType<'string'>;

    readonly claimType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new identity or provenance claim about the actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assertIdentityClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assertIdentityClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new identity or provenance claim about the actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [claimObject]
 * @param {ActionParam.PrimitiveType<"string">} claimPredicate
 * @param {ActionParam.PrimitiveType<"string">} claimSubject
 * @param {ActionParam.PrimitiveType<"string">} claimType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assertIdentityClaim extends ActionDefinition<assertIdentityClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertIdentityClaim';
    description: 'Record a new identity or provenance claim about the actor.';
    displayName: 'Assert Identity Claim';
    modifiedEntities: {
      IdentityClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: assertIdentityClaim.ParamsDefinition;
    rid: 'ri.action.assert-identity-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assert-identity-claim';

    signatures: assertIdentityClaim.Signatures;
  };
  apiName: 'assertIdentityClaim';
  type: 'action';
  unsanitizedApiName: 'assert-identity-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const assertIdentityClaim: assertIdentityClaim = {
  apiName: 'assertIdentityClaim',
  type: 'action',
  unsanitizedApiName: 'assert-identity-claim',
  osdkMetadata: $osdkMetadata,
};
