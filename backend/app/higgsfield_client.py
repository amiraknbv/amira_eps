from __future__ import annotations

import asyncio
from typing import Any, Dict, Optional

import httpx

from .config import settings
from .schemas import GenerateVideoRequest, HiggsfieldJobResult, DEFAULT_PROMPT


class HiggsfieldClient:
    def __init__(self, client: Optional[httpx.AsyncClient] = None) -> None:
        self._client = client or httpx.AsyncClient()
        self._owns_client = client is None
        self._settings = settings()

    async def __aenter__(self) -> "HiggsfieldClient":
        return self

    async def __aexit__(self, exc_type, exc, tb) -> None:  # type: ignore[override]
        if self._owns_client:
            await self._client.aclose()

    async def generate_video(self, payload: GenerateVideoRequest) -> HiggsfieldJobResult:
        job_set = await self._create_job_set(payload)
        job_set_id = job_set["id"]
        job_id = job_set["jobs"][0]["id"]

        result = await self._poll_for_completion(job_set_id)
        job_data = result["jobs"][0]
        results_payload = job_data.get("results") or {}

        video_asset = results_payload.get("raw") or results_payload.get("video")
        thumbnail_asset = results_payload.get("min") or results_payload.get("thumbnail")

        return HiggsfieldJobResult(
            status=job_data.get("status", "unknown"),
            video_url=video_asset.get("url") if video_asset else None,
            thumbnail_url=thumbnail_asset.get("url") if thumbnail_asset else None,
            job_id=job_id,
            job_set_id=job_set_id,
        )

    async def _create_job_set(self, payload: GenerateVideoRequest) -> Dict[str, Any]:
        api_payload = self._build_payload(payload)
        response = await self._client.post(
            f"{self._settings.higgsfield_base_url}/job-sets",
            json=api_payload,
            headers=self._headers,
            timeout=None,
        )
        response.raise_for_status()
        return response.json()

    async def _poll_for_completion(self, job_set_id: str) -> Dict[str, Any]:
        deadline = asyncio.get_event_loop().time() + self._settings.polling_timeout
        url = f"{self._settings.higgsfield_base_url}/job-sets/{job_set_id}"

        while True:
            response = await self._client.get(url, headers=self._headers)
            response.raise_for_status()
            payload = response.json()
            job = payload["jobs"][0]
            status = job.get("status")

            if status in {"completed", "failed"}:
                return payload

            if asyncio.get_event_loop().time() > deadline:
                raise TimeoutError(
                    f"Polling timed out after {self._settings.polling_timeout} seconds for job-set {job_set_id}"
                )

            await asyncio.sleep(self._settings.polling_interval)

    def _build_payload(self, request: GenerateVideoRequest) -> Dict[str, Any]:
        prompt = request.prompt_override or self._compose_prompt(request)

        return {
            "type": "minimax_hailuo_02",
            "input_params": {
                "prompt": prompt,
                "input_images": [
                    {"type": "image_base64", "value": request.first_image_base64},
                    {"type": "image_base64", "value": request.last_image_base64},
                ],
                "locations": [loc.model_dump() for loc in request.locations],
                "tour_title": request.tour_title,
                "agency_name": request.agency_name,
            },
        }

    def _compose_prompt(self, request: GenerateVideoRequest) -> str:
        location_list = ", ".join(location.name for location in request.locations)
        intro = f"Tour: {request.tour_title}."
        if request.agency_name:
            intro = f"Agency {request.agency_name} presents {request.tour_title}."

        guidance = f"Locations to highlight in order: {location_list}."
        extra_descriptions = "; ".join(
            filter(None, (location.description for location in request.locations))
        )
        if extra_descriptions:
            guidance += f" Descriptions: {extra_descriptions}."

        return f"{intro} {guidance} {DEFAULT_PROMPT}"

    @property
    def _headers(self) -> Dict[str, str]:
        return {
            "Content-Type": "application/json",
            "hf-api-key": self._settings.higgsfield_api_key,
            "hf-secret": self._settings.higgsfield_api_secret,
        }


async def generate_video(request: GenerateVideoRequest) -> HiggsfieldJobResult:
    async with HiggsfieldClient() as client:
        return await client.generate_video(request)
