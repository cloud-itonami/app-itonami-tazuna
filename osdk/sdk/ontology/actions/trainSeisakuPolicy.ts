import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace trainSeisakuPolicy {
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
    policyCode: {
      displayName: 'PolicyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readyForHandoff: {
      displayName: 'ReadyForHandoff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trainedAt: {
      displayName: 'TrainedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trainingEpochs: {
      displayName: 'TrainingEpochs';
      multiplicity: false;
      nullable: false;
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
    validationScore: {
      displayName: 'ValidationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Initiate imitation-learning training of a policy artifact from collected demonstration episodes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyCode: ActionParam.PrimitiveType<'string'>;

    readonly readyForHandoff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly trainedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trainingEpochs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate imitation-learning training of a policy artifact from collected demonstration episodes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trainSeisakuPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trainSeisakuPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate imitation-learning training of a policy artifact from collected demonstration episodes.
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
 * @param {ActionParam.PrimitiveType<"string">} policyCode
 * @param {ActionParam.PrimitiveType<"boolean">} [readyForHandoff]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [trainedAt]
 * @param {ActionParam.PrimitiveType<"integer">} trainingEpochs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} validationScore
 */
export interface trainSeisakuPolicy extends ActionDefinition<trainSeisakuPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trainSeisakuPolicy';
    description: 'Initiate imitation-learning training of a policy artifact from collected demonstration episodes.';
    displayName: 'Train Policy Artifact';
    modifiedEntities: {
      Suishin: {
        created: true;
        modified: false;
      };
    };
    parameters: trainSeisakuPolicy.ParamsDefinition;
    rid: 'ri.action.train-seisaku-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'train-seisaku-policy';

    signatures: trainSeisakuPolicy.Signatures;
  };
  apiName: 'trainSeisakuPolicy';
  type: 'action';
  unsanitizedApiName: 'train-seisaku-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const trainSeisakuPolicy: trainSeisakuPolicy = {
  apiName: 'trainSeisakuPolicy',
  type: 'action',
  unsanitizedApiName: 'train-seisaku-policy',
  osdkMetadata: $osdkMetadata,
};
