from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.routers import roadmap
from app.db.database import engine, Base

# Create db tables if they don't exist
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Production-grade AI API for Generating Deep Actionable Career Roadmaps.",
    version="2.0.0"
)

# Standardized CORS Handling for Frontend connections / Deployment compatibility
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Expand this exactly in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Application Routers linking
app.include_router(roadmap.router, prefix=settings.API_V1_STR)

@app.get("/")
def read_root():
    return {
        "status": "healthy", 
        "service": settings.PROJECT_NAME,
        "active_endpoints": [
            f"{settings.API_V1_STR}/roadmaps/generate",
            f"{settings.API_V1_STR}/roadmaps/"
        ]
    }
