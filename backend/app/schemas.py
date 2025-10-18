from __future__ import annotations

from typing import List, Optional

from pydantic import BaseModel, Field, HttpUrl


DEFAULT_PROMPT = (
    "Realistic continuation of the reference image as a forward walking video. "
    "The camera moves steadily ahead, maintaining natural height (~1.7m). The environment "
    "gradually changes in perspective and depth, with warm golden-hour lighting and soft shadows. "
    "Few people visible, peaceful ambiance. Real physical motion only — no zooms or cinematic dolly effects. "
    "Feels like walking calmly toward the scene. Style notes: forward linear motion, warm golden light, "
    "slow pace, natural camera sway, cinematic realism."
)


class TourLocation(BaseModel):
    name: str = Field(..., description="Name of the location within the tour route")
    description: Optional[str] = Field(
        None, description="Optional description to help tailor the video generation"
    )


class GenerateVideoRequest(BaseModel):
    tour_title: str = Field(..., description="Marketing name for the tour")
    agency_name: Optional[str] = Field(None, description="Optional name of the agency submitting the tour")
    locations: List[TourLocation] = Field(..., description="List of locations in the tour")
    first_image_base64: str = Field(
        ..., description="Base64 encoded image representing the starting point of the tour"
    )
    last_image_base64: str = Field(
        ..., description="Base64 encoded image representing the ending point of the tour"
    )
    prompt_override: Optional[str] = Field(
        None,
        description="Optional custom prompt to override the default cinematic walking video prompt",
    )


class HiggsfieldJobResult(BaseModel):
    status: str
    video_url: Optional[HttpUrl] = None
    thumbnail_url: Optional[HttpUrl] = None
    job_id: str
    job_set_id: str


class GenerateVideoResponse(BaseModel):
    message: str
    result: HiggsfieldJobResult
