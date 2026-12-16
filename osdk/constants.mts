export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tazuna" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tazuna-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tazunafleetteleop" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTazuna" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tazuna Fleet Teleoperation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Remote-robotics fleet operation, teleoperation control plane, and demonstration-to-autonomy learning loop for the Tazuna (手綱) system." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tazunaFleetTeleopToRepositoryAnchor",
    "fromObject": "Kikotsu",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tazunaFleetTeleopToCanonicalParent",
    "fromObject": "Kikotsu",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "Suishin": "entityId",
  "JishuTenkan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-kikotsu": {
    "objectType": "Kikotsu",
    "primaryKey": "entityId"
  },
  "dispatch-suishin-mission": {
    "objectType": "Senshitsu",
    "primaryKey": "entityId"
  },
  "open-shouwa-session": {
    "objectType": "Shouwa",
    "primaryKey": "entityId"
  },
  "capture-seisaku-episode": {
    "objectType": "Seisaku",
    "primaryKey": "entityId"
  },
  "train-seisaku-policy": {
    "objectType": "Suishin",
    "primaryKey": "entityId"
  },
  "execute-jishu-tenkan": {
    "objectType": "JishuTenkan",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
