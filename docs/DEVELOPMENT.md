# Development

## Docker Desktop

Start Docker Desktop. Copy `backend/.env.example` to `backend/.env` and set `SECRET_KEY` to a random value of at least 32 characters. Provider credentials are optional during normal product development.

From the repository root, build and start the frontend, backend, PostgreSQL, and Qdrant:

```bash
docker compose up --build
```

Open `http://localhost:5173`; API docs are at `http://localhost:8000/docs`. The backend waits for PostgreSQL and Qdrant, applies Alembic migrations automatically, then starts. PostgreSQL and Qdrant are exposed at ports 5432 and 6333. Docker volumes retain database, vector index, uploaded document data, and Linux-only frontend dependencies. `docker compose down` stops the stack without deleting data; `docker compose down -v` deletes those volumes.

Password recovery does not require a paid provider. Organization administrators can create a one-time 30-minute link from **Users & Roles**. To deliver public recovery requests automatically, configure the optional `SMTP_*` values and set `FRONTEND_URL` to the public frontend origin; Gmail app passwords and other standard SMTP services work without code changes.

## Backend

From `backend/`:

```bash
python -m venv venv
./venv/Scripts/pip install -r requirements.txt
./venv/Scripts/alembic upgrade head
./venv/Scripts/uvicorn main:app --reload
./venv/Scripts/python -m pytest -q
```

## Frontend

Copy `frontend/.env.example` to `frontend/.env`, then from `frontend/`:

```bash
npm install
npm run dev
npm run lint
npm run type-check
npm run build
```

The web application runs at `http://localhost:5173`; the API and interactive schema run at `http://localhost:8000` and `http://localhost:8000/docs`.

Generated frontend build output is intentionally ignored. Do not commit `frontend/dist`.
