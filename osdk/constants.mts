export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tazuna" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tazuna-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tazunafleetteleop" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTazuna" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tazuna Fleet Teleoperation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for remote-robotics fleet management, teleoperation sessions, demonstration capture, and supervised autonomy hand-off governed by the Tazuna reins metaphor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tazuna-fleet-teleop-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Kikotsu": "entityId",
  "Senshitsu": "entityId",
  "Shouwa": "entityId",
  "Seisaku": "entityId",
  "JishuTenkan": "entityId",
  "Suishin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-kikotsu": {
    "objectType": "Kikotsu",
    "primaryKey": "entityId"
  },
  "open-senshitsu": {
    "objectType": "Senshitsu",
    "primaryKey": "entityId"
  },
  "capture-shouwa": {
    "objectType": "Shouwa",
    "primaryKey": "entityId"
  },
  "train-seisaku": {
    "objectType": "Seisaku",
    "primaryKey": "entityId"
  },
  "execute-jishu-tenkan": {
    "objectType": "JishuTenkan",
    "primaryKey": "entityId"
  },
  "dispatch-suishin": {
    "objectType": "Suishin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
