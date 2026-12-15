import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace declarePipeline {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresCapabilities: {
      displayName: 'RequiresCapabilities';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    triggerTopic: {
      displayName: 'TriggerTopic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerType: {
      displayName: 'TriggerType';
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
   * Add a new pipeline declaration to an actor's manifest with trigger and capability requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly requiresCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly triggerTopic: ActionParam.PrimitiveType<'string'>;

    readonly triggerType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new pipeline declaration to an actor's manifest with trigger and capability requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: declarePipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<declarePipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new pipeline declaration to an actor's manifest with trigger and capability requirements.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"string">} [requiresCapabilities]
 * @param {ActionParam.PrimitiveType<"string">} triggerTopic
 * @param {ActionParam.PrimitiveType<"string">} triggerType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface declarePipeline extends ActionDefinition<declarePipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'declarePipeline';
    description: "Add a new pipeline declaration to an actor's manifest with trigger and capability requirements.";
    displayName: 'Declare Pipeline';
    modifiedEntities: {
      PipelineDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: declarePipeline.ParamsDefinition;
    rid: 'ri.action.declare-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'declare-pipeline';

    signatures: declarePipeline.Signatures;
  };
  apiName: 'declarePipeline';
  type: 'action';
  unsanitizedApiName: 'declare-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const declarePipeline: declarePipeline = {
  apiName: 'declarePipeline',
  type: 'action',
  unsanitizedApiName: 'declare-pipeline',
  osdkMetadata: $osdkMetadata,
};
