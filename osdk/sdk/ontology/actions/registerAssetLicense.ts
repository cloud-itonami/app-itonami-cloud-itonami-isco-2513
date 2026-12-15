import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAssetLicense {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetName: {
      displayName: 'AssetName';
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
    licenseRegistered: {
      displayName: 'LicenseRegistered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Registers a license for a cited asset, satisfying the license-provenance hard invariant. Without registration the asset is unusable at any confidence.
   */
  export interface Params {
    readonly assetName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseRegistered: ActionParam.PrimitiveType<'boolean'>;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a license for a cited asset, satisfying the license-provenance hard invariant. Without registration the asset is unusable at any confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAssetLicense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAssetLicense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a license for a cited asset, satisfying the license-provenance hard invariant. Without registration the asset is unusable at any confidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} licenseRegistered
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAssetLicense extends ActionDefinition<registerAssetLicense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAssetLicense';
    description: 'Registers a license for a cited asset, satisfying the license-provenance hard invariant. Without registration the asset is unusable at any confidence.';
    displayName: 'Register Asset License';
    modifiedEntities: {
      CitedAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAssetLicense.ParamsDefinition;
    rid: 'ri.action.register-asset-license';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-asset-license';

    signatures: registerAssetLicense.Signatures;
  };
  apiName: 'registerAssetLicense';
  type: 'action';
  unsanitizedApiName: 'register-asset-license';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAssetLicense: registerAssetLicense = {
  apiName: 'registerAssetLicense',
  type: 'action',
  unsanitizedApiName: 'register-asset-license',
  osdkMetadata: $osdkMetadata,
};
