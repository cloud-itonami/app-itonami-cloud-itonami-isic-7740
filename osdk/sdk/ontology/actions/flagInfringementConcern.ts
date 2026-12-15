import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagInfringementConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedIpPortfolioRef: {
      displayName: 'AffectedIpPortfolioRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernSeverity: {
      displayName: 'ConcernSeverity';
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
    description: {
      displayName: 'Description';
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
    flaggedAt: {
      displayName: 'FlaggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Raises a new infringement concern against an IP portfolio, recording severity and description.
   */
  export interface Params {
    readonly affectedIpPortfolioRef: ActionParam.PrimitiveType<'string'>;

    readonly concernSeverity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raises a new infringement concern against an IP portfolio, recording severity and description.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagInfringementConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagInfringementConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raises a new infringement concern against an IP portfolio, recording severity and description.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedIpPortfolioRef
 * @param {ActionParam.PrimitiveType<"string">} concernSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [description]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} flaggedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagInfringementConcern extends ActionDefinition<flagInfringementConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagInfringementConcern';
    description: 'Raises a new infringement concern against an IP portfolio, recording severity and description.';
    displayName: 'Flag Infringement Concern';
    modifiedEntities: {
      InfringementConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagInfringementConcern.ParamsDefinition;
    rid: 'ri.action.flag-infringement-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-infringement-concern';

    signatures: flagInfringementConcern.Signatures;
  };
  apiName: 'flagInfringementConcern';
  type: 'action';
  unsanitizedApiName: 'flag-infringement-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagInfringementConcern: flagInfringementConcern = {
  apiName: 'flagInfringementConcern',
  type: 'action',
  unsanitizedApiName: 'flag-infringement-concern',
  osdkMetadata: $osdkMetadata,
};
