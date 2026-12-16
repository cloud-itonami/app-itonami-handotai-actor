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
    didIdentifier: {
      displayName: 'DidIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    domainSlug: {
      displayName: 'DomainSlug';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestCid: {
      displayName: 'ManifestCid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryTier: {
      displayName: 'RegistryTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
  };

  /**
   * Registers a new actor descriptor with DID identity, ISIC classification, and manifest binding.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly domainSlug: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly manifestCid?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new actor descriptor with DID identity, ISIC classification, and manifest binding.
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
 * Registers a new actor descriptor with DID identity, ISIC classification, and manifest binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didIdentifier
 * @param {ActionParam.PrimitiveType<"string">} domainSlug
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"string">} [manifestCid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [registryTier]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerActorDescriptor extends ActionDefinition<registerActorDescriptor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerActorDescriptor';
    description: 'Registers a new actor descriptor with DID identity, ISIC classification, and manifest binding.';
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
