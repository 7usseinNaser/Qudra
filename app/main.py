import logging

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.exceptions import AppError
<<<<<<< HEAD
from app.routers import auth, capabilities, challenges, evidence, health, problems, projects, tasks, users, workspaces, workspace_tasks
=======
from app.routers import auth, capabilities, evidence, health, problems, projects, tasks, users, workspaces, workspace_tasks
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("qudra")

app = FastAPI(title=settings.PROJECT_NAME)

app.add_middleware(
    CORSMiddleware,
<<<<<<< HEAD
    allow_origins=[origin.strip() for origin in settings.ALLOWED_ORIGINS.split(",") if origin.strip()],
=======
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "https://qudra-backend.onrender.com",
    ],
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(AppError)
def app_error_handler(request: Request, exc: AppError) -> JSONResponse:
    return JSONResponse(status_code=exc.status_code, content={"detail": exc.detail})


@app.exception_handler(Exception)
def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    # Never leak internal exception details to the client (spec section 10).
    logger.exception("Unhandled exception on %s %s", request.method, request.url)
    return JSONResponse(status_code=500, content={"detail": "Internal server error."})


app.include_router(health.router)
app.include_router(auth.router, prefix=settings.API_V1_PREFIX)
app.include_router(auth.router, prefix="/api")
app.include_router(users.router, prefix=settings.API_V1_PREFIX)
app.include_router(users.router, prefix="/api")
app.include_router(capabilities.router, prefix=settings.API_V1_PREFIX)
app.include_router(capabilities.router, prefix="/api")
<<<<<<< HEAD
app.include_router(challenges.router, prefix=settings.API_V1_PREFIX)
app.include_router(challenges.router, prefix="/api")
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
app.include_router(projects.router, prefix=settings.API_V1_PREFIX)
app.include_router(projects.router, prefix="/api")
app.include_router(evidence.router, prefix=settings.API_V1_PREFIX)
app.include_router(evidence.router, prefix="/api")
app.include_router(problems.router, prefix=settings.API_V1_PREFIX)
app.include_router(problems.router, prefix="/api")
app.include_router(tasks.router, prefix=settings.API_V1_PREFIX)
app.include_router(tasks.router, prefix="/api")
app.include_router(workspace_tasks.router, prefix=settings.API_V1_PREFIX)
app.include_router(workspace_tasks.router, prefix="/api")
app.include_router(workspaces.router, prefix=settings.API_V1_PREFIX)
app.include_router(workspaces.router, prefix="/api")



