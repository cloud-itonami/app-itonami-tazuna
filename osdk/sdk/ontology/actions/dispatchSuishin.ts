import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchSuishin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadline: {
      displayName: 'Deadline';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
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
    isDispatched: {
      displayName: 'IsDispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    missionType: {
      displayName: 'MissionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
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
   * Assign and dispatch a mission to a registered robot with priority and deadline constraints.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly missionType: ActionParam.PrimitiveType<'string'>;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign and dispatch a mission to a registered robot with priority and deadline constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchSuishin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchSuishin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign and dispatch a mission to a registered robot with priority and deadline constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deadline
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDispatched]
 * @param {ActionParam.PrimitiveType<"string">} missionType
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchSuishin extends ActionDefinition<dispatchSuishin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchSuishin';
    description: 'Assign and dispatch a mission to a registered robot with priority and deadline constraints.';
    displayName: 'Dispatch Mission';
    modifiedEntities: {
      Suishin: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchSuishin.ParamsDefinition;
    rid: 'ri.action.dispatch-suishin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-suishin';

    signatures: dispatchSuishin.Signatures;
  };
  apiName: 'dispatchSuishin';
  type: 'action';
  unsanitizedApiName: 'dispatch-suishin';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchSuishin: dispatchSuishin = {
  apiName: 'dispatchSuishin',
  type: 'action',
  unsanitizedApiName: 'dispatch-suishin',
  osdkMetadata: $osdkMetadata,
};
