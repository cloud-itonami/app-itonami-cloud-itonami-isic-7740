import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleReviewOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedReviewer: {
      displayName: 'AssignedReviewer';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    relatedLicenseRecordId: {
      displayName: 'RelatedLicenseRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewType: {
      displayName: 'ReviewType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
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
   * Creates a scheduled review for a license record, specifying the review type and assigned reviewer.
   */
  export interface Params {
    readonly assignedReviewer?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly relatedLicenseRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewType: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a scheduled review for a license record, specifying the review type and assigned reviewer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleReviewOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleReviewOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a scheduled review for a license record, specifying the review type and assigned reviewer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedReviewer]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompleted
 * @param {ActionParam.PrimitiveType<"string">} [relatedLicenseRecordId]
 * @param {ActionParam.PrimitiveType<"string">} reviewType
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleReviewOperation extends ActionDefinition<scheduleReviewOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleReviewOperation';
    description: 'Creates a scheduled review for a license record, specifying the review type and assigned reviewer.';
    displayName: 'Schedule Review Operation';
    modifiedEntities: {
      ReviewSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleReviewOperation.ParamsDefinition;
    rid: 'ri.action.schedule-review-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-review-operation';

    signatures: scheduleReviewOperation.Signatures;
  };
  apiName: 'scheduleReviewOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-review-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleReviewOperation: scheduleReviewOperation = {
  apiName: 'scheduleReviewOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-review-operation',
  osdkMetadata: $osdkMetadata,
};
