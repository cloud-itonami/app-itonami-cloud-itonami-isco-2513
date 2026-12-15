import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateDraftLinks {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brokenLinkCount: {
      displayName: 'BrokenLinkCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftTitle: {
      displayName: 'DraftTitle';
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
    internalLinkCount: {
      displayName: 'InternalLinkCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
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
   * Checks that every internal link in the draft targets a page within the same draft set. Broken links trigger a hold.
   */
  export interface Params {
    readonly brokenLinkCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftTitle: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly internalLinkCount: ActionParam.PrimitiveType<'integer'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pageCount: ActionParam.PrimitiveType<'integer'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks that every internal link in the draft targets a page within the same draft set. Broken links trigger a hold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateDraftLinks.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateDraftLinks.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks that every internal link in the draft targets a page within the same draft set. Broken links trigger a hold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [brokenLinkCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftTitle
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} internalLinkCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} pageCount
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateDraftLinks extends ActionDefinition<validateDraftLinks.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateDraftLinks';
    description: 'Checks that every internal link in the draft targets a page within the same draft set. Broken links trigger a hold.';
    displayName: 'Validate Draft Internal Links';
    modifiedEntities: {
      WebDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: validateDraftLinks.ParamsDefinition;
    rid: 'ri.action.validate-draft-links';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-draft-links';

    signatures: validateDraftLinks.Signatures;
  };
  apiName: 'validateDraftLinks';
  type: 'action';
  unsanitizedApiName: 'validate-draft-links';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateDraftLinks: validateDraftLinks = {
  apiName: 'validateDraftLinks',
  type: 'action',
  unsanitizedApiName: 'validate-draft-links',
  osdkMetadata: $osdkMetadata,
};
