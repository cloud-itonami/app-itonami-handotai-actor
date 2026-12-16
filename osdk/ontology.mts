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

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The identity surface of a semiconductor supply-chain actor, declaring what the actor is and what it requires.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registryTier: str(),
    manifestCid: str(),
    isActive: bool(),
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

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "Identity Claim",
  pluralDisplayName: "Identity Claims",
  description: "A verifiable identity claim asserted by an actor descriptor, bound to a DID and validated via mesh components.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimSubject: str(),
    claimIssuer: str(),
    claimType: str(),
    issuedAt: ts(),
    isRevoked: bool(),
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

export const objMeshComponent = defineObject({
  apiName: "MeshComponent",
  displayName: "Mesh Component",
  pluralDisplayName: "Mesh Components",
  description: "A Kotoba mesh component declared in the actor manifest, defining execution topology and triggers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    sourcePath: str(),
    scale: int(),
    triggerTopic: str(),
    requiredCapabilities: str(),
    placementTier: str(),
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

export const objPipelineDeclaration = defineObject({
  apiName: "PipelineDeclaration",
  displayName: "Pipeline Declaration",
  pluralDisplayName: "Pipeline Declarations",
  description: "A declared pipeline within the actor descriptor, specifying execution mode and governance constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    declaredAt: ts(),
    isDeactivated: bool(),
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

export const objVerificationCheck = defineObject({
  apiName: "VerificationCheck",
  displayName: "Verification Check",
  pluralDisplayName: "Verification Checks",
  description: "A structural or network verification check performed against the actor descriptor surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    checkType: str(),
    requiresNetwork: bool(),
    totalAssertions: int(),
    passedAssertions: int(),
    executedAt: ts(),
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

export const linkActorDescriptorHasIdentityClaim = defineLink({
  apiName: "actorDescriptorHasIdentityClaim",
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
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDescriptorDeclaresMeshComponent = defineLink({
  apiName: "actorDescriptorDeclaresMeshComponent",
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
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDescriptorDeclaresPipeline = defineLink({
  apiName: "actorDescriptorDeclaresPipeline",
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
      apiName: "actorDescriptor",
      displayName: "actorDescriptor",
      pluralDisplayName: "actorDescriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityClaimValidatedByVerificationCheck = defineLink({
  apiName: "identityClaimValidatedByVerificationCheck",
  one: {
    object: objIdentityClaim,
    metadata: {
      apiName: "validationChecks",
      displayName: "validationChecks",
      pluralDisplayName: "validationChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationCheck,
    metadata: {
      apiName: "identityClaim",
      displayName: "identityClaim",
      pluralDisplayName: "identityClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineDeclarationExecutedByMeshComponent = defineLink({
  apiName: "pipelineDeclarationExecutedByMeshComponent",
  one: {
    object: objPipelineDeclaration,
    metadata: {
      apiName: "executingComponents",
      displayName: "executingComponents",
      pluralDisplayName: "executingComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshComponent,
    metadata: {
      apiName: "pipelineDeclaration",
      displayName: "pipelineDeclaration",
      pluralDisplayName: "pipelineDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "handotaiActorDescriptorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "handotaiActorDescriptorGovernedRecords",
      displayName: "handotaiActorDescriptorGovernedRecords",
      pluralDisplayName: "handotaiActorDescriptorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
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
  apiName: "handotaiActorDescriptorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "handotaiActorDescriptorDomainItems",
      displayName: "handotaiActorDescriptorDomainItems",
      pluralDisplayName: "handotaiActorDescriptorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorDescriptor = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "register-actor-descriptor",
  displayName: "Register Actor Descriptor",
  description: "Registers a new actor descriptor with DID identity, ISIC classification, and manifest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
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
  description: "Asserts a verifiable identity claim bound to a DID subject and issuer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimSubject: reqStr(),
    claimIssuer: reqStr(),
    claimType: reqStr(),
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
  description: "Declares a new pipeline with execution mode and egress governance constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    declaredAt: reqTs(),
    isDeactivated: reqBool(),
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
  description: "Executes a structural or network verification check against the descriptor surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    checkType: reqStr(),
    requiresNetwork: reqBool(),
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
  description: "Deactivates a declared pipeline, preventing further execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    declaredAt: reqTs(),
    isDeactivated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
