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
  description: "Common governed interface for cloud-itonami/app-itonami-handotai-actor under ADR-2608130100 and ADR-0093.",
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

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The identity surface of a named actor — what it declares, not what it implements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didWeb: str(),
    westPath: str(),
    originFamily: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    riskLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineDeclaration = defineObject({
  apiName: "PipelineDeclaration",
  displayName: "Pipeline Declaration",
  pluralDisplayName: "Pipeline Declarations",
  description: "A declared pipeline entry within the actor manifest — what the actor promises to run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    triggerType: str(),
    triggerTopic: str(),
    requiresCapabilities: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshComponent = defineObject({
  apiName: "MeshComponent",
  displayName: "Mesh Component",
  pluralDisplayName: "Mesh Components",
  description: "A Kotoba mesh component declared in kotoba.app.edn with source, scale, and placement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    sourcePath: str(),
    scale: int(),
    placementSpread: str(),
    placementTier: str(),
    requiresCapabilities: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationCheck = defineObject({
  apiName: "VerificationCheck",
  displayName: "Verification Check",
  pluralDisplayName: "Verification Checks",
  description: "A single structural or network assertion checked by verify-descriptor.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    requiresNetwork: bool(),
    lastResult: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "Identity Claim",
  pluralDisplayName: "Identity Claims",
  description: "A claim about the actor's identity or provenance recorded in docs/identity-claims.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimType: str(),
    claimSubject: str(),
    claimPredicate: str(),
    claimObject: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeclaresPipeline = defineLink({
  apiName: "declaresPipeline",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "pipelineDeclarations",
      displayName: "pipelineDeclarations",
      pluralDisplayName: "pipelineDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineDeclaration,
    metadata: {
      apiName: "declaringActor",
      displayName: "declaringActor",
      pluralDisplayName: "declaringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostsMeshComponent = defineLink({
  apiName: "hostsMeshComponent",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "meshComponents",
      displayName: "meshComponents",
      pluralDisplayName: "meshComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshComponent,
    metadata: {
      apiName: "hostingActor",
      displayName: "hostingActor",
      pluralDisplayName: "hostingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByCheck = defineLink({
  apiName: "verifiedByCheck",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "verificationChecks",
      displayName: "verificationChecks",
      pluralDisplayName: "verificationChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationCheck,
    metadata: {
      apiName: "verifiedActor",
      displayName: "verifiedActor",
      pluralDisplayName: "verifiedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssertsIdentityClaim = defineLink({
  apiName: "assertsIdentityClaim",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "identityClaims",
      displayName: "identityClaims",
      pluralDisplayName: "identityClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityClaim,
    metadata: {
      apiName: "claimSubjectActor",
      displayName: "claimSubjectActor",
      pluralDisplayName: "claimSubjectActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersPipeline = defineLink({
  apiName: "triggersPipeline",
  one: {
    object: objMeshComponent,
    metadata: {
      apiName: "triggeredPipelines",
      displayName: "triggeredPipelines",
      pluralDisplayName: "triggeredPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineDeclaration,
    metadata: {
      apiName: "triggeringComponent",
      displayName: "triggeringComponent",
      pluralDisplayName: "triggeringComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterActorDescriptor = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "register-actor-descriptor",
  displayName: "Register Actor Descriptor",
  description: "Create or update an actor descriptor record with DID, ISIC code, and origin family.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didWeb: reqStr(),
    westPath: reqStr(),
    originFamily: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeclarePipeline = defineCreateObjectAction({
  objectType: objPipelineDeclaration,
  apiName: "declare-pipeline",
  displayName: "Declare Pipeline",
  description: "Add a new pipeline declaration to an actor's manifest with trigger and capability requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    triggerType: reqStr(),
    triggerTopic: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunVerificationCheck = defineCreateObjectAction({
  objectType: objVerificationCheck,
  apiName: "run-verification-check",
  displayName: "Run Verification Check",
  description: "Execute a structural or network verification check and record the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    requiresNetwork: reqBool(),
    lastResult: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertIdentityClaim = defineCreateObjectAction({
  objectType: objIdentityClaim,
  apiName: "assert-identity-claim",
  displayName: "Assert Identity Claim",
  description: "Record a new identity or provenance claim about the actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimType: reqStr(),
    claimSubject: reqStr(),
    claimPredicate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivatePipeline = defineCreateObjectAction({
  objectType: objPipelineDeclaration,
  apiName: "deactivate-pipeline",
  displayName: "Deactivate Pipeline",
  description: "Mark a pipeline declaration as inactive without deleting it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    triggerType: reqStr(),
    triggerTopic: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
