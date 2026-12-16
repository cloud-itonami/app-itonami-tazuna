import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureSeisakuEpisode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    captureTimestamp: {
      displayName: 'CaptureTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    consentBound: {
      displayName: 'ConsentBound';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    episodeCode: {
      displayName: 'EpisodeCode';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceSessionId: {
      displayName: 'SourceSessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trajectoryLength: {
      displayName: 'TrajectoryLength';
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
  };

  /**
   * Capture a consent-bound demonstration episode from an active teleoperation session trajectory.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly captureTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly consentBound: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly episodeCode: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceSessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly trajectoryLength: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture a consent-bound demonstration episode from an active teleoperation session trajectory.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureSeisakuEpisode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureSeisakuEpisode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture a consent-bound demonstration episode from an active teleoperation session trajectory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [captureTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} consentBound
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} episodeCode
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceSessionId]
 * @param {ActionParam.PrimitiveType<"integer">} trajectoryLength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureSeisakuEpisode extends ActionDefinition<captureSeisakuEpisode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureSeisakuEpisode';
    description: 'Capture a consent-bound demonstration episode from an active teleoperation session trajectory.';
    displayName: 'Capture Demonstration';
    modifiedEntities: {
      Seisaku: {
        created: true;
        modified: false;
      };
    };
    parameters: captureSeisakuEpisode.ParamsDefinition;
    rid: 'ri.action.capture-seisaku-episode';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-seisaku-episode';

    signatures: captureSeisakuEpisode.Signatures;
  };
  apiName: 'captureSeisakuEpisode';
  type: 'action';
  unsanitizedApiName: 'capture-seisaku-episode';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureSeisakuEpisode: captureSeisakuEpisode = {
  apiName: 'captureSeisakuEpisode',
  type: 'action',
  unsanitizedApiName: 'capture-seisaku-episode',
  osdkMetadata: $osdkMetadata,
};
