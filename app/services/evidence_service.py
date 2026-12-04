import uuid
from sqlalchemy.orm import Session

from app.core.exceptions import (
<<<<<<< HEAD
    AppError,
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    CapabilityNotFoundError,
    EvidenceValidationError,
    ProjectAccessDeniedError,
    ProjectNotFoundError,
)
<<<<<<< HEAD
from app.db.models.evidence import Evidence, EvidenceType, VerificationStatus
from app.repositories.capability_repository import CapabilityRepository
from app.repositories.evidence_repository import EvidenceRepository
from app.repositories.project_repository import ProjectRepository
from app.schemas.evidence import EvidenceCreate


class EvidenceReviewUnavailableError(AppError):
    status_code = 403
    detail = "Evidence review is not available until reviewer roles are configured."


=======
from app.db.models.evidence import Evidence, EvidenceType
from app.repositories.capability_repository import CapabilityRepository
from app.repositories.evidence_repository import EvidenceRepository
from app.repositories.project_repository import ProjectRepository
from app.repositories.user_capability_repository import UserCapabilityRepository
from app.schemas.evidence import EvidenceCreate


>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
class EvidenceService:
    def __init__(self, db: Session):
        self.db = db
        self.repo = EvidenceRepository(db)
        self.capability_repo = CapabilityRepository(db)
        self.project_repo = ProjectRepository(db)
<<<<<<< HEAD
=======
        self.user_capability_repo = UserCapabilityRepository(db)
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

    def create(self, user_id: uuid.UUID, data: EvidenceCreate) -> Evidence:
        if self.capability_repo.get_by_id(data.capability_id) is None:
            raise CapabilityNotFoundError()

        if data.type == EvidenceType.PROJECT:
            if data.project_id is None:
                raise EvidenceValidationError("project_id is required when evidence type is PROJECT.")
            project = self.project_repo.get_by_id(data.project_id)
            if project is None:
                raise ProjectNotFoundError()
            if project.owner_id != user_id:
                raise ProjectAccessDeniedError()
        elif data.project_id is not None:
            raise EvidenceValidationError("project_id must be omitted unless evidence type is PROJECT.")

        evidence = self.repo.create(
            user_id=user_id,
            capability_id=data.capability_id,
            type=data.type,
            project_id=data.project_id,
            title=data.title,
            description=data.description,
            strength=data.strength,
            score=data.score if (data.score and data.score > 0) else data.strength,
<<<<<<< HEAD
            verification_status=VerificationStatus.PENDING,
            evidence_metadata=data.evidence_metadata,
        )

=======
            verification_status=data.verification_status,
            evidence_metadata=data.evidence_metadata,
        )

        self.user_capability_repo.upsert_add_strength(
            user_id=user_id, capability_id=data.capability_id, delta=data.strength
        )

>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
        from app.services.capability_scoring_service import CapabilityScoringService

        CapabilityScoringService(self.db).recalculate_user_capability(
            user_id=user_id, capability_id=data.capability_id
        )

        return evidence

    def update_verification_status(
        self, user_id: uuid.UUID, evidence_id: uuid.UUID, status: str
    ) -> Evidence:
<<<<<<< HEAD
        raise EvidenceReviewUnavailableError(
            "Evidence review is not available until reviewer roles are configured."
        )

    def list_for_user(self, user_id: uuid.UUID) -> list[Evidence]:
        return self.repo.list_for_user(user_id)
=======
        evidence = self.repo.db.get(Evidence, evidence_id)
        if evidence is None:
            raise EvidenceValidationError("Evidence not found.")
        if evidence.user_id != user_id:
            raise ProjectAccessDeniedError("You do not have access to this evidence.")

        evidence.verification_status = status
        self.repo.db.commit()
        self.repo.db.refresh(evidence)

        from app.services.capability_scoring_service import CapabilityScoringService

        CapabilityScoringService(self.db).recalculate_user_capability(
            user_id=user_id, capability_id=evidence.capability_id
        )

        return evidence

    def list_for_user(self, user_id: uuid.UUID) -> list[Evidence]:
        return self.repo.list_for_user(user_id)
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
