import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tazuna under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKikotsu = defineObject({
  apiName: "Kikotsu",
  displayName: "Robot Descriptor",
  pluralDisplayName: "Robot Descriptors",
  description: "A registered robotic body in the fleet, identified by its model and serial, with capability and health metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelCode: str(),
    serialNumber: str(),
    capabilityTier: str(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSenshitsu = defineObject({
  apiName: "Senshitsu",
  displayName: "Teleoperation Session",
  pluralDisplayName: "Teleoperation Sessions",
  description: "A live remote-control session binding an operator to a robot, with safety-gate state and duration tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    sessionState: str(),
    startedAt: ts(),
    endedAt: ts(),
    safetyGatePassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShouwa = defineObject({
  apiName: "Shouwa",
  displayName: "Demonstration Record",
  pluralDisplayName: "Demonstration Records",
  description: "A consent-bound trajectory capture from a teleoperation session, used as training data for policy learning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSessionId: str(),
    trajectoryLength: int(),
    consentGranted: bool(),
    capturedAt: ts(),
    qualityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeisaku = defineObject({
  apiName: "Seisaku",
  displayName: "Policy Artifact",
  pluralDisplayName: "Policy Artifacts",
  description: "A learned imitation/behavior-cloning policy produced by federated training over demonstration records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    algorithmFamily: str(),
    trainingEpochs: int(),
    validationLoss: dbl(),
    isDeployable: bool(),
    trainedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJishuTenkan = defineObject({
  apiName: "JishuTenkan",
  displayName: "Autonomy Handoff",
  pluralDisplayName: "Autonomy Handoffs",
  description: "A supervised transition event from teleoperation to autonomous operation, gated by policy readiness and safety checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    robotId: str(),
    handoffState: str(),
    supervisorSignature: str(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuishin = defineObject({
  apiName: "Suishin",
  displayName: "Mission Dispatch",
  pluralDisplayName: "Mission Dispatchs",
  description: "A dispatched mission assignment linking a robot to a task objective with priority and deadline constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionType: str(),
    priority: int(),
    deadline: ts(),
    isDispatched: bool(),
    dispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkKikotsuOperatedBy = defineLink({
  apiName: "kikotsuOperatedBy",
  one: {
    object: objSenshitsu,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikotsu,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShouwaDerivedFrom = defineLink({
  apiName: "shouwaDerivedFrom",
  one: {
    object: objShouwa,
    metadata: {
      apiName: "demonstrations",
      displayName: "demonstrations",
      pluralDisplayName: "demonstrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSenshitsu,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeisakuTrainedOn = defineLink({
  apiName: "seisakuTrainedOn",
  one: {
    object: objSeisaku,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShouwa,
    metadata: {
      apiName: "demonstration",
      displayName: "demonstration",
      pluralDisplayName: "demonstration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJishuTenkanEngages = defineLink({
  apiName: "jishuTenkanEngages",
  one: {
    object: objJishuTenkan,
    metadata: {
      apiName: "handoffs",
      displayName: "handoffs",
      pluralDisplayName: "handoffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeisaku,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuishinAssignedTo = defineLink({
  apiName: "suishinAssignedTo",
  one: {
    object: objSuishin,
    metadata: {
      apiName: "missions",
      displayName: "missions",
      pluralDisplayName: "missions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikotsu,
    metadata: {
      apiName: "robotRef5",
      displayName: "robotRef5",
      pluralDisplayName: "robotRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterKikotsu = defineCreateObjectAction({
  objectType: objKikotsu,
  apiName: "register-kikotsu",
  displayName: "Register Robot",
  description: "Register a new robotic body into the fleet registry with model, serial, and capability metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelCode: reqStr(),
    serialNumber: reqStr(),
    capabilityTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenSenshitsu = defineCreateObjectAction({
  objectType: objSenshitsu,
  apiName: "open-senshitsu",
  displayName: "Open Teleoperation Session",
  description: "Initiate a teleoperation session binding an operator to a robot, passing the safety gate check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    sessionState: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureShouwa = defineCreateObjectAction({
  objectType: objShouwa,
  apiName: "capture-shouwa",
  displayName: "Capture Demonstration",
  description: "Record a consent-bound demonstration trajectory from an active teleoperation session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceSessionId: reqStr(),
    trajectoryLength: reqInt(),
    consentGranted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrainSeisaku = defineCreateObjectAction({
  objectType: objSeisaku,
  apiName: "train-seisaku",
  displayName: "Train Policy Artifact",
  description: "Launch a federated imitation-learning training run over approved demonstration records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    algorithmFamily: reqStr(),
    trainingEpochs: reqInt(),
    validationLoss: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteJishuTenkan = defineCreateObjectAction({
  objectType: objJishuTenkan,
  apiName: "execute-jishu-tenkan",
  displayName: "Execute Autonomy Handoff",
  description: "Supervised transition of a robot from teleoperation to autonomous control using a validated policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyId: reqStr(),
    robotId: reqStr(),
    handoffState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSuishin = defineCreateObjectAction({
  objectType: objSuishin,
  apiName: "dispatch-suishin",
  displayName: "Dispatch Mission",
  description: "Assign and dispatch a mission to a registered robot with priority and deadline constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionType: reqStr(),
    priority: reqInt(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
