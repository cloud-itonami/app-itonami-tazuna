import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openShouwaSession {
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
    operatorSignature: {
      displayName: 'OperatorSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    safetyInterlockActive: {
      displayName: 'SafetyInterlockActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionCode: {
      displayName: 'SessionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionEndedAt: {
      displayName: 'SessionEndedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionStartedAt: {
      displayName: 'SessionStartedAt';
      multiplicity: false;
      nullable: false;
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
   * Open a new teleoperation session binding an operator signature to a robot unit for remote guidance.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorSignature: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyInterlockActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionCode: ActionParam.PrimitiveType<'string'>;

    readonly sessionEndedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionStartedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new teleoperation session binding an operator signature to a robot unit for remote guidance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openShouwaSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openShouwaSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new teleoperation session binding an operator signature to a robot unit for remote guidance.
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
 * @param {ActionParam.PrimitiveType<"string">} operatorSignature
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyInterlockActive]
 * @param {ActionParam.PrimitiveType<"string">} sessionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionEndedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStartedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openShouwaSession extends ActionDefinition<openShouwaSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openShouwaSession';
    description: 'Open a new teleoperation session binding an operator signature to a robot unit for remote guidance.';
    displayName: 'Open Teleoperation Session';
    modifiedEntities: {
      Shouwa: {
        created: true;
        modified: false;
      };
    };
    parameters: openShouwaSession.ParamsDefinition;
    rid: 'ri.action.open-shouwa-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-shouwa-session';

    signatures: openShouwaSession.Signatures;
  };
  apiName: 'openShouwaSession';
  type: 'action';
  unsanitizedApiName: 'open-shouwa-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const openShouwaSession: openShouwaSession = {
  apiName: 'openShouwaSession',
  type: 'action',
  unsanitizedApiName: 'open-shouwa-session',
  osdkMetadata: $osdkMetadata,
};
