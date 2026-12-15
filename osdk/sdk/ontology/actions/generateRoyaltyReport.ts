import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateRoyaltyReport {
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
    generatedAt: {
      displayName: 'GeneratedAt';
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
    isSubmitted: {
      displayName: 'IsSubmitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relatedLicenseRecordId: {
      displayName: 'RelatedLicenseRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportingPeriod: {
      displayName: 'ReportingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalRoyaltyAmount: {
      displayName: 'TotalRoyaltyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Generates a royalty report for a given reporting period linked to a verified license record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSubmitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relatedLicenseRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly totalRoyaltyAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a royalty report for a given reporting period linked to a verified license record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateRoyaltyReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateRoyaltyReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a royalty report for a given reporting period linked to a verified license record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSubmitted]
 * @param {ActionParam.PrimitiveType<"string">} [relatedLicenseRecordId]
 * @param {ActionParam.PrimitiveType<"string">} reportingPeriod
 * @param {ActionParam.PrimitiveType<"double">} totalRoyaltyAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateRoyaltyReport extends ActionDefinition<generateRoyaltyReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateRoyaltyReport';
    description: 'Generates a royalty report for a given reporting period linked to a verified license record.';
    displayName: 'Generate Royalty Report';
    modifiedEntities: {
      RoyaltyReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateRoyaltyReport.ParamsDefinition;
    rid: 'ri.action.generate-royalty-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-royalty-report';

    signatures: generateRoyaltyReport.Signatures;
  };
  apiName: 'generateRoyaltyReport';
  type: 'action';
  unsanitizedApiName: 'generate-royalty-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateRoyaltyReport: generateRoyaltyReport = {
  apiName: 'generateRoyaltyReport',
  type: 'action',
  unsanitizedApiName: 'generate-royalty-report',
  osdkMetadata: $osdkMetadata,
};
