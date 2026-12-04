import json
import logging

import httpx

from app.core.config import settings
from app.schemas.problem import ProblemAnalysisResponse

logger = logging.getLogger("qudra.gemini")


async def analyze_problem_with_gemini(*, description: str, title: str | None, domain: str | None) -> ProblemAnalysisResponse:
    if not settings.GEMINI_API_KEY:
        raise RuntimeError("Gemini is not configured (GEMINI_API_KEY is missing).")

    prompt = f"""Analyze the following product problem for the QUDRA platform. Return a JSON object with exactly these fields: project_type (string), domain (string or null), target_users (array of strings), problem_summary (string), solution_direction (string), required_capabilities (array of objects with name, category, importance integer 0-100, required_level, reason), technical_requirements (array of strings), potential_features (array of strings), constraints (array of strings). Rank required capabilities by importance descending. Do not assess any person's skills.

Title: {title or 'Not specified'}
Domain: {domain or 'Infer from problem'}
Problem: {description}"""
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{settings.GEMINI_MODEL}:generateContent"
    async with httpx.AsyncClient(timeout=45) as client:
        response = await client.post(
            url,
            headers={"x-goog-api-key": settings.GEMINI_API_KEY},
            json={
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2},
            },
        )
    if response.is_error:
        logger.error("Gemini API failed with status %s", response.status_code)
        raise RuntimeError(f"Gemini API returned HTTP {response.status_code}.")

    data = response.json()
    try:
        raw = data["candidates"][0]["content"]["parts"][0]["text"]
        parsed = json.loads(raw)
    except (KeyError, IndexError, TypeError, json.JSONDecodeError) as exc:
        raise RuntimeError("Gemini returned an invalid structured response.") from exc
    return ProblemAnalysisResponse.model_validate(parsed)
