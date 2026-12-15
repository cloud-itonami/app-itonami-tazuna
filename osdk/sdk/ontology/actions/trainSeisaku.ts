import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace trainSeisaku {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    algorithmFamily: {
      displayName: 'AlgorithmFamily';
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
    isDeployable: {
      displayName: 'IsDeployable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    validationLoss: {
      displayName: 'ValidationLoss';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Launch a federated imitation-learning training run over approved demonstration records.
   */
  export interface Params {
    readonly algorithmFamily: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trainedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trainingEpochs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationLoss: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launch a federated imitation-learning training run over approved demonstration records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trainSeisaku.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trainSeisaku.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Launch a federated imitation-learning training run over approved demonstration records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} algorithmFamily
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [trainedAt]
 * @param {ActionParam.PrimitiveType<"integer">} trainingEpochs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} validationLoss
 */
export interface trainSeisaku extends ActionDefinition<trainSeisaku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trainSeisaku';
    description: 'Launch a federated imitation-learning training run over approved demonstration records.';
    displayName: 'Train Policy Artifact';
    modifiedEntities: {
      Seisaku: {
        created: true;
        modified: false;
      };
    };
    parameters: trainSeisaku.ParamsDefinition;
    rid: 'ri.action.train-seisaku';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'train-seisaku';

    signatures: trainSeisaku.Signatures;
  };
  apiName: 'trainSeisaku';
  type: 'action';
  unsanitizedApiName: 'train-seisaku';
  osdkMetadata: typeof $osdkMetadata;
}

export const trainSeisaku: trainSeisaku = {
  apiName: 'trainSeisaku',
  type: 'action',
  unsanitizedApiName: 'train-seisaku',
  osdkMetadata: $osdkMetadata,
};
