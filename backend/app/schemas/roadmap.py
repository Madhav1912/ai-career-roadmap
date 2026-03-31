from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

# --- INPUT SCHEMAS ---
class RoadmapRequest(BaseModel):
    goal: str = Field(..., description="The user's career goal, e.g., 'Data Scientist'")
    skill_level: str = Field(..., description="Beginner, Intermediate, or Advanced")
    time_availability: str = Field(..., description="e.g., '6 months', '1 year'")

# --- LLM OUTPUT / ROADMAP STRUCTURE SCHEMAS ---
class RoadmapItem(BaseModel):
    name: str = Field(..., description="Title of the step or skill")
    description: str = Field(..., description="Detailed description or focus area")

class RoadmapResource(BaseModel):
    name: str
    type: str = Field(..., description="E.g., Course, Book, Documentation")
    link: str

class RoadmapProject(BaseModel):
    title: str
    description: str
    difficulty: str

class RoadmapResponseData(BaseModel):
    goal: str
    skills: List[RoadmapItem]
    timeline: List[RoadmapItem]
    resources: List[RoadmapResource]
    projects: List[RoadmapProject]
    tools: List[str]

    class Config:
        from_attributes = True

# --- DATABASE RECORD SCHEMAS ---
class RoadmapRecordResponse(BaseModel):
    id: str
    goal: str
    skill_level: str
    time_availability: str
    roadmap_data: RoadmapResponseData
    created_at: datetime

    class Config:
        from_attributes = True
