export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7740" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-774-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ipleaseoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7740" as const;
export const ONTOLOGY_DISPLAY_NAME = "IP Lease Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 class 7740 IP-leasing back-office operations, modelling license records, proposals, governor decisions, and royalty coordination through a structured oversight pipelin" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ip-lease-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LicenseRecord": "entityId",
  "LeaseProposal": "entityId",
  "GovernorDecision": "entityId",
  "RoyaltyReport": "entityId",
  "InfringementConcern": "entityId",
  "ReviewSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-license-record": {
    "objectType": "LicenseRecord",
    "primaryKey": "entityId"
  },
  "submit-lease-proposal": {
    "objectType": "LeaseProposal",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "generate-royalty-report": {
    "objectType": "RoyaltyReport",
    "primaryKey": "entityId"
  },
  "flag-infringement-concern": {
    "objectType": "InfringementConcern",
    "primaryKey": "entityId"
  },
  "schedule-review-operation": {
    "objectType": "ReviewSchedule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
