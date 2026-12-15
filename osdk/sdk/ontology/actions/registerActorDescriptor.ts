import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerActorDescriptor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didWeb: {
      displayName: 'DidWeb';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    domainSlug: {
      displayName: 'DomainSlug';
      multiplicity: false;
      nullable: true;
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originFamily: {
      displayName: 'OriginFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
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
    westPath: {
      displayName: 'WestPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create or update an actor descriptor record with DID, ISIC code, and origin family.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didWeb: ActionParam.PrimitiveType<'string'>;

    readonly domainSlug?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly originFamily: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly westPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update an actor descriptor record with DID, ISIC code, and origin family.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerActorDescriptor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerActorDescriptor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update an actor descriptor record with DID, ISIC code, and origin family.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didWeb
 * @param {ActionParam.PrimitiveType<"string">} [domainSlug]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicRev5Code]
 * @param {ActionParam.PrimitiveType<"string">} originFamily
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} westPath
 */
export interface registerActorDescriptor extends ActionDefinition<registerActorDescriptor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerActorDescriptor';
    description: 'Create or update an actor descriptor record with DID, ISIC code, and origin family.';
    displayName: 'Register Actor Descriptor';
    modifiedEntities: {
      ActorDescriptor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerActorDescriptor.ParamsDefinition;
    rid: 'ri.action.register-actor-descriptor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-actor-descriptor';

    signatures: registerActorDescriptor.Signatures;
  };
  apiName: 'registerActorDescriptor';
  type: 'action';
  unsanitizedApiName: 'register-actor-descriptor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerActorDescriptor: registerActorDescriptor = {
  apiName: 'registerActorDescriptor',
  type: 'action',
  unsanitizedApiName: 'register-actor-descriptor',
  osdkMetadata: $osdkMetadata,
};
