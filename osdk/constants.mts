export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2513" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-251-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitywebstudioisco2513" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2513" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Web Studio Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2513 (Web and Multimedia Developers) covering asset licensing, draft integrity, and the langgraph pipeline from intake through governance to commit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-web-studio-isco-2513-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WebMultimediaAdvisor": "entityId",
  "WebMultimediaGovernor": "entityId",
  "CitedAsset": "entityId",
  "WebDraft": "entityId",
  "AuditLedgerEntry": "entityId",
  "Iscooccupation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-asset-license": {
    "objectType": "CitedAsset",
    "primaryKey": "entityId"
  },
  "validate-draft-links": {
    "objectType": "WebDraft",
    "primaryKey": "entityId"
  },
  "commit-draft": {
    "objectType": "WebDraft",
    "primaryKey": "entityId"
  },
  "hold-draft": {
    "objectType": "WebDraft",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
