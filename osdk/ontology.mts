import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKikotsu = defineObject({
  apiName: "Kikotsu",
  displayName: "Robot Unit",
  pluralDisplayName: "Robot Units",
  description: "A registered physical robot in the fleet, identified by hardware descriptor and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitCode: str(),
    hardwareDescriptor: str(),
    operationalStatus: str(),
    lastTelemetryAt: ts(),
    autonomyLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSenshitsu = defineObject({
  apiName: "Senshitsu",
  displayName: "Mission Record",
  pluralDisplayName: "Mission Records",
  description: "A dispatched mission assignment linking a robot unit to a task objective with dispatch authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    missionCode: str(),
    objectiveDescription: str(),
    dispatchTimestamp: ts(),
    completionTimestamp: ts(),
    dispatchAuthorized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShouwa = defineObject({
  apiName: "Shouwa",
  displayName: "Teleoperation Session",
  pluralDisplayName: "Teleoperation Sessions",
  description: "A live or archived teleoperation session where an operator remotely guides a robot through a mission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionCode: str(),
    operatorSignature: str(),
    sessionStartedAt: ts(),
    sessionEndedAt: ts(),
    safetyInterlockActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeisaku = defineObject({
  apiName: "Seisaku",
  displayName: "Demonstration Episode",
  pluralDisplayName: "Demonstration Episodes",
  description: "A consent-bound trajectory recording captured from teleoperation, used as training data for policy learning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeCode: str(),
    consentBound: bool(),
    trajectoryLength: int(),
    captureTimestamp: ts(),
    sourceSessionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuishin = defineObject({
  apiName: "Suishin",
  displayName: "Policy Artifact",
  pluralDisplayName: "Policy Artifacts",
  description: "A trained imitation-learning policy artifact derived from demonstration episodes, ready for supervised autonomy hand-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCode: str(),
    trainingEpochs: int(),
    validationScore: dbl(),
    trainedAt: ts(),
    readyForHandoff: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJishuTenkan = defineObject({
  apiName: "JishuTenkan",
  displayName: "Autonomy Handoff Record",
  pluralDisplayName: "Autonomy Handoff Records",
  description: "A governed record of supervised autonomy transition from teleoperation to learned policy execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffCode: str(),
    handoffTimestamp: ts(),
    supervisedBy: str(),
    handoffSuccessful: bool(),
    postHandoffStability: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToUnit = defineLink({
  apiName: "assignedToUnit",
  one: {
    object: objSenshitsu,
    metadata: {
      apiName: "assignedMissions",
      displayName: "assignedMissions",
      pluralDisplayName: "assignedMissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikotsu,
    metadata: {
      apiName: "assignedUnit",
      displayName: "assignedUnit",
      pluralDisplayName: "assignedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatedBySession = defineLink({
  apiName: "operatedBySession",
  one: {
    object: objKikotsu,
    metadata: {
      apiName: "teleopSessions",
      displayName: "teleopSessions",
      pluralDisplayName: "teleopSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShouwa,
    metadata: {
      apiName: "operatedUnit",
      displayName: "operatedUnit",
      pluralDisplayName: "operatedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCapturedFromSession = defineLink({
  apiName: "capturedFromSession",
  one: {
    object: objSeisaku,
    metadata: {
      apiName: "demonstrationEpisodes",
      displayName: "demonstrationEpisodes",
      pluralDisplayName: "demonstrationEpisodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShouwa,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrainedFromEpisodes = defineLink({
  apiName: "trainedFromEpisodes",
  one: {
    object: objSuishin,
    metadata: {
      apiName: "sourceEpisodes",
      displayName: "sourceEpisodes",
      pluralDisplayName: "sourceEpisodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeisaku,
    metadata: {
      apiName: "trainedPolicy",
      displayName: "trainedPolicy",
      pluralDisplayName: "trainedPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandoffForUnit = defineLink({
  apiName: "handoffForUnit",
  one: {
    object: objJishuTenkan,
    metadata: {
      apiName: "handoffRecords",
      displayName: "handoffRecords",
      pluralDisplayName: "handoffRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikotsu,
    metadata: {
      apiName: "handoffUnit",
      displayName: "handoffUnit",
      pluralDisplayName: "handoffUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tazunaFleetTeleopToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tazunaFleetTeleopGovernedRecords",
      displayName: "tazunaFleetTeleopGovernedRecords",
      pluralDisplayName: "tazunaFleetTeleopGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikotsu,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tazunaFleetTeleopToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tazunaFleetTeleopDomainItems",
      displayName: "tazunaFleetTeleopDomainItems",
      pluralDisplayName: "tazunaFleetTeleopDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikotsu,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterKikotsu = defineCreateObjectAction({
  objectType: objKikotsu,
  apiName: "register-kikotsu",
  displayName: "Register Robot Unit",
  description: "Register a new robot unit into the fleet with hardware descriptor and initial operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitCode: reqStr(),
    hardwareDescriptor: reqStr(),
    operationalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSuishinMission = defineCreateObjectAction({
  objectType: objSenshitsu,
  apiName: "dispatch-suishin-mission",
  displayName: "Dispatch Mission",
  description: "Dispatch a mission to a registered robot unit with operator authorization and objective specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    missionCode: reqStr(),
    objectiveDescription: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenShouwaSession = defineCreateObjectAction({
  objectType: objShouwa,
  apiName: "open-shouwa-session",
  displayName: "Open Teleoperation Session",
  description: "Open a new teleoperation session binding an operator signature to a robot unit for remote guidance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionCode: reqStr(),
    operatorSignature: reqStr(),
    sessionStartedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureSeisakuEpisode = defineCreateObjectAction({
  objectType: objSeisaku,
  apiName: "capture-seisaku-episode",
  displayName: "Capture Demonstration",
  description: "Capture a consent-bound demonstration episode from an active teleoperation session trajectory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeCode: reqStr(),
    consentBound: reqBool(),
    trajectoryLength: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrainSeisakuPolicy = defineCreateObjectAction({
  objectType: objSuishin,
  apiName: "train-seisaku-policy",
  displayName: "Train Policy Artifact",
  description: "Initiate imitation-learning training of a policy artifact from collected demonstration episodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyCode: reqStr(),
    trainingEpochs: reqInt(),
    validationScore: reqDbl(),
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
  description: "Execute a supervised autonomy handoff transitioning a robot from teleoperation to learned policy execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffCode: reqStr(),
    handoffTimestamp: reqTs(),
    supervisedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
