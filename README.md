diff --git a/README.md b/README.md
index 709838922c387cd52353d6645931ad8ab98331d2..09b071d449d50592021cafda7570640b9c4e1122 100644
--- a/README.md
+++ b/README.md
@@ -1 +1,125 @@
-# amira_eps
+# VoyageFlow Studio
+
+VoyageFlow Studio is a two-part application tailored for travel and tourism agencies. It lets
+marketers craft immersive walking tour previews by combining curated itineraries with the
+Higgsfield Minimax Hailuo 02 image-to-video model.
+
+- **Frontend** — React + Vite single-page application inspired by Higgsfield's design language.
+- **Backend** — FastAPI service that accepts tour metadata, calls the Higgsfield platform APIs, and
+  returns generated video assets.
+
+## Project structure
+
+```
+.
+├── backend/              # FastAPI application
+│   ├── app/
+│   │   ├── config.py
+│   │   ├── higgsfield_client.py
+│   │   ├── main.py
+│   │   └── schemas.py
+│   ├── .env.example
+│   └── pyproject.toml
+├── frontend/             # React + Vite client
+│   ├── index.html
+│   ├── package.json
+│   └── src/
+│       ├── App.jsx
+│       ├── components/
+│       ├── hooks/
+│       └── styles/
+└── README.md
+```
+
+## Getting started
+
+### Backend
+
+1. Copy the example environment file and add your Higgsfield credentials:
+
+   ```bash
+   cd backend
+   cp .env.example .env
+   ```
+
+2. Install dependencies and run the server (using Poetry or pip):
+
+   ```bash
+   poetry install
+   poetry run uvicorn app.main:app --reload
+   ```
+
+   Or with `pip`:
+
+   ```bash
+   python -m venv .venv
+   source .venv/bin/activate
+   pip install fastapi uvicorn[standard] httpx python-multipart python-dotenv
+   uvicorn app.main:app --reload
+   ```
+
+3. The API will be available at `http://localhost:8000`. Use the interactive docs at
+   `http://localhost:8000/docs` to test the `/api/generate` endpoint.
+
+### Frontend
+
+1. Install dependencies and start the dev server:
+
+   ```bash
+   cd frontend
+   npm install
+   npm run dev
+   ```
+
+2. Vite serves the SPA on `http://localhost:5173`. The dev server proxies `/api` calls to
+   `http://localhost:8000`.
+
+## API contract
+
+`POST /api/generate`
+
+Request body:
+
+```json
+{
+  "tour_title": "Mediterranean Sunset Stroll",
+  "agency_name": "Skyline Journeys",
+  "locations": [
+    { "name": "Gothic Quarter", "description": "Narrow alleys with golden light" },
+    { "name": "La Rambla", "description": "Lively boulevard with street art" }
+  ],
+  "first_image_base64": "...",
+  "last_image_base64": "...",
+  "prompt_override": null
+}
+```
+
+The backend wraps the fixed cinematic walking prompt around the location context and forwards the
+payload to Higgsfield. It automatically polls the job status until completion and returns the asset
+URLs:
+
+```json
+{
+  "message": "Generation request completed",
+  "result": {
+    "status": "completed",
+    "video_url": "https://.../asset.mp4",
+    "thumbnail_url": "https://.../thumb.webp",
+    "job_id": "...",
+    "job_set_id": "..."
+  }
+}
+```
+
+## Deployment notes
+
+- Set the `HIGGSFIELD_API_KEY` and `HIGGSFIELD_API_SECRET` environment variables wherever the backend
+  is hosted.
+- The frontend `VITE_API_BASE_URL` environment variable can be added to configure requests in
+  production (update the Axios base URL accordingly).
+- For hackathon demos, mock the Higgsfield API by returning stored JSON while integrating real calls
+  in staging/prod.
+
+## License
+
+This project is provided as-is for hackathon evaluation purposes.
# amira_eps
