<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-handotai-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-handotai-actor-v1`
- **Display Name**: Handotai Actor Descriptor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `handotaiActorDescriptorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `handotaiActorDescriptorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ActorDescriptor` (PK: `entityId`) — The identity surface of a semiconductor supply-chain actor, declaring what the actor is and what it requires.
- `IdentityClaim` (PK: `entityId`) — A verifiable identity claim asserted by an actor descriptor, bound to a DID and validated via mesh components.
- `MeshComponent` (PK: `entityId`) — A Kotoba mesh component declared in the actor manifest, defining execution topology and triggers.
- `PipelineDeclaration` (PK: `entityId`) — A declared pipeline within the actor descriptor, specifying execution mode and governance constraints.
- `VerificationCheck` (PK: `entityId`) — A structural or network verification check performed against the actor descriptor surface.
