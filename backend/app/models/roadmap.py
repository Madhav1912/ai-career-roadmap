from sqlalchemy import Column, String, Text, DateTime
from datetime import datetime
import uuid
from app.db.database import Base

class RoadmapRecord(Base):
    __tablename__ = "roadmaps"

    # UUID Primary Key
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    
    # User Inputs
    goal = Column(String, index=True)
    skill_level = Column(String)
    time_availability = Column(String)
    
    # Roadmap Data stored directly as JSON text
    roadmap_data = Column(Text, nullable=False)
    
    # Metadata
    created_at = Column(DateTime, default=datetime.utcnow)
