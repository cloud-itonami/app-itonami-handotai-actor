export const REPO_FULL_NAME = "cloud-itonami/app-itonami-handotai-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-handotai-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.handotaiactordescriptor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHandotaiActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Handotai Actor Descriptor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the semiconductor supply-chain actor descriptor surface, covering actor identity, pipeline declarations, mesh components, and verification invariants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/handotai-actor-descriptor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorDescriptor": "entityId",
  "PipelineDeclaration": "entityId",
  "MeshComponent": "entityId",
  "VerificationCheck": "entityId",
  "IdentityClaim": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-descriptor": {
    "objectType": "ActorDescriptor",
    "primaryKey": "entityId"
  },
  "declare-pipeline": {
    "objectType": "PipelineDeclaration",
    "primaryKey": "entityId"
  },
  "run-verification-check": {
    "objectType": "VerificationCheck",
    "primaryKey": "entityId"
  },
  "assert-identity-claim": {
    "objectType": "IdentityClaim",
    "primaryKey": "entityId"
  },
  "deactivate-pipeline": {
    "objectType": "PipelineDeclaration",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
