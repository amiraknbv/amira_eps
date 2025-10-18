from __future__ import annotations

import os
from dataclasses import dataclass


DEFAULT_BASE_URL = "https://platform.higgsfield.ai/v1"


@dataclass
class Settings:
    higgsfield_api_key: str
    higgsfield_api_secret: str
    higgsfield_base_url: str = DEFAULT_BASE_URL
    polling_interval: float = 5.0
    polling_timeout: float = 180.0

    @classmethod
    def from_env(cls) -> "Settings":
        api_key = os.getenv("HIGGSFIELD_API_KEY")
        api_secret = os.getenv("HIGGSFIELD_API_SECRET")

        if not api_key or not api_secret:
            raise RuntimeError(
                "HIGGSFIELD_API_KEY and HIGGSFIELD_API_SECRET environment variables must be set"
            )

        base_url = os.getenv("HIGGSFIELD_BASE_URL", DEFAULT_BASE_URL)
        polling_interval = float(os.getenv("HIGGSFIELD_POLLING_INTERVAL", 5.0))
        polling_timeout = float(os.getenv("HIGGSFIELD_POLLING_TIMEOUT", 180.0))

        return cls(
            higgsfield_api_key=api_key,
            higgsfield_api_secret=api_secret,
            higgsfield_base_url=base_url,
            polling_interval=polling_interval,
            polling_timeout=polling_timeout,
        )


settings = Settings.from_env
