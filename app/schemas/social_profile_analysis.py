from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class GitHubProfileAnalysisRequest(BaseModel):
    repository_full_names: list[str] = Field(min_length=1, max_length=3)
    linkedin_context: str | None = Field(default=None, max_length=12000)
    allow_gemini_processing: Literal[True]


class GitHubFindingCitation(BaseModel):
    source_type: Literal["PUBLIC_GITHUB", "USER_SUPPLIED_LINKEDIN"]
    source_label: str
    source_url: str | None = None
    excerpt: str = Field(min_length=1, max_length=500)


class GitHubCapabilityFinding(BaseModel):
    capability: str = Field(min_length=1, max_length=120)
    observation: str = Field(min_length=1, max_length=1200)
    citations: list[GitHubFindingCitation] = Field(min_length=1, max_length=6)


class GitHubRepositorySummary(BaseModel):
    full_name: str
    url: str
    languages: list[str]
    files_reviewed: list[str]


class GitHubProfileAnalysisRead(BaseModel):
    review_status: Literal["DRAFT_FOR_HUMAN_REVIEW"] = "DRAFT_FOR_HUMAN_REVIEW"
    generated_at: datetime
    summary: str = Field(min_length=1, max_length=2000)
    findings: list[GitHubCapabilityFinding]
    repositories: list[GitHubRepositorySummary]
    limitations: list[str]
