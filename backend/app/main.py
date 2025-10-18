from __future__ import annotations

import logging
from typing import Dict

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from . import higgsfield_client
from .schemas import GenerateVideoRequest, GenerateVideoResponse

logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Tour Video Generator", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["health"])
async def healthcheck() -> Dict[str, str]:
    return {"status": "ok"}


@app.post("/api/generate", response_model=GenerateVideoResponse, tags=["generation"])
async def generate_video(request: GenerateVideoRequest) -> GenerateVideoResponse:
    try:
        result = await higgsfield_client.generate_video(request)
    except httpx.HTTPStatusError as exc:
        logger.exception("Generation failed with HTTP error")
        raise HTTPException(status_code=exc.response.status_code, detail=exc.response.text)
    except Exception as exc:  # noqa: BLE001
        logger.exception("Unexpected error during generation")
        raise HTTPException(status_code=500, detail=str(exc))

    return GenerateVideoResponse(
        message="Generation request completed",
        result=result,
    )
