import uuid

from sqlalchemy.orm import Session

from app.core.exceptions import (
    CapabilityNotFoundError,
    ProjectAccessDeniedError,
    ProjectCapabilityAlreadyExistsError,
    ProjectNotFoundError,
)
from app.db.models.evidence import EvidenceType, VerificationStatus
from app.db.models.project import Project
from app.repositories.capability_repository import CapabilityRepository
from app.repositories.project_repository import ProjectRepository
from app.schemas.project import ProjectCreate, ProjectUpdate


class ProjectService:
    def __init__(self, db: Session):
        self.repo = ProjectRepository(db)
        self.capability_repo = CapabilityRepository(db)

    def create(self, owner_id: uuid.UUID, data: ProjectCreate) -> Project:
        return self.repo.create(
            owner_id=owner_id,
            title=data.title,
            description=data.description,
            status=data.status,
            technologies=data.technologies,
            contribution=data.contribution,
        )

    def list_for_owner(self, owner_id: uuid.UUID) -> list[Project]:
        return self.repo.list_for_owner(owner_id)

    def get_owned(self, owner_id: uuid.UUID, project_id: uuid.UUID) -> Project:
        project = self.repo.get_by_id(project_id)
        if project is None:
            raise ProjectNotFoundError()
        if project.owner_id != owner_id:
            raise ProjectAccessDeniedError()
        return project

    def update(self, owner_id: uuid.UUID, project_id: uuid.UUID, data: ProjectUpdate) -> Project:
        project = self.get_owned(owner_id, project_id)
        return self.repo.update(
            project,
            title=data.title,
            description=data.description,
            status=data.status,
            technologies=data.technologies,
            contribution=data.contribution,
        )

    def add_capability(self, owner_id: uuid.UUID, project_id: uuid.UUID, capability_id: uuid.UUID):
        project = self.get_owned(owner_id, project_id)
        # Ensure the capability actually exists before tagging.
        if self.capability_repo.get_by_id(capability_id) is None:
            raise CapabilityNotFoundError()
        if self.repo.get_project_capability(project.id, capability_id):
            raise ProjectCapabilityAlreadyExistsError()
        link = self.repo.add_capability(project.id, capability_id)
        self._create_project_evidence(owner_id, project, capability_id)
        return link

    def _create_project_evidence(
        self, owner_id: uuid.UUID, project: Project, capability_id: uuid.UUID
    ) -> None:
        """Create reviewable PROJECT evidence when a project is tagged.

        The evidence is PENDING by default: linking a project is a user claim,
        not independent verification. The deterministic strength is a scoring
        seed that reviewers can override; it is not an AI-generated verdict.
        """
        from app.schemas.evidence import EvidenceCreate
        from app.services.evidence_service import EvidenceService

        description_parts = [f"Project: {project.title}"]
        if project.description:
            description_parts.append(project.description)
        if project.technologies:
            description_parts.append("Technologies: " + ", ".join(project.technologies))
        if project.contribution:
            description_parts.append("Contributions: " + ", ".join(project.contribution))

        EvidenceService(self.repo.db).create(
            user_id=owner_id,
            data=EvidenceCreate(
                capability_id=capability_id,
                type=EvidenceType.PROJECT,
                project_id=project.id,
                title=f"Project evidence: {project.title}",
                description="\n".join(description_parts),
                strength=80.0,
                verification_status=VerificationStatus.PENDING,
                evidence_metadata={
                    "source": "project_capability_tag",
                    "project_status": project.status.value,
                    "technologies": project.technologies,
                    "contribution": project.contribution,
                },
            ),
        )
