<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tazuna — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tazuna-v1`
- **Display Name**: Tazuna Fleet Teleoperation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tazunaFleetTeleopToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tazunaFleetTeleopToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Kikotsu` (PK: `entityId`) — A registered physical robot in the fleet, identified by hardware descriptor and operational status.
- `Senshitsu` (PK: `entityId`) — A dispatched mission assignment linking a robot unit to a task objective with dispatch authorization.
- `Shouwa` (PK: `entityId`) — A live or archived teleoperation session where an operator remotely guides a robot through a mission.
- `Seisaku` (PK: `entityId`) — A consent-bound trajectory recording captured from teleoperation, used as training data for policy learning.
- `Suishin` (PK: `entityId`) — A trained imitation-learning policy artifact derived from demonstration episodes, ready for supervised autonomy hand-off.
- `JishuTenkan` (PK: `entityId`) — A governed record of supervised autonomy transition from teleoperation to learned policy execution.
