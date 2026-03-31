from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from app.schemas.roadmap import RoadmapRequest, RoadmapRecordResponse, RoadmapResponseData
from app.models.roadmap import RoadmapRecord
from app.db.database import get_db
from app.services.llm_service import LLMService

router = APIRouter(prefix="/roadmaps", tags=["Roadmaps"])

@router.post("/generate", response_model=RoadmapRecordResponse)
async def generate_and_save_roadmap(req: RoadmapRequest, db: Session = Depends(get_db)):
    """
    1. Triggers the LLM service to gather JSON roadmap dynamically
    2. Packages the roadmap inside a JSON structure
    3. Persists the exact structure to Database
    4. Returns exact data to client for hydration
    """
    try:
        # Ask LLM
        roadmap_json = await LLMService.generate_career_roadmap(
            goal=req.goal,
            skill_level=req.skill_level,
            time_availability=req.time_availability
        )

        # Validate structured dictionary mapped correctly
        roadmap_parsed = RoadmapResponseData(**roadmap_json)

        # Build DB Record
        new_record = RoadmapRecord(
            goal=req.goal,
            skill_level=req.skill_level,
            time_availability=req.time_availability,
            roadmap_data=roadmap_parsed.model_dump_json() # DB saves payload
        )

        db.add(new_record)
        db.commit()
        db.refresh(new_record)

        # Formulate output structure
        return RoadmapRecordResponse(
            id=str(new_record.id),
            goal=new_record.goal,
            skill_level=new_record.skill_level,
            time_availability=new_record.time_availability,
            roadmap_data=roadmap_parsed,
            created_at=new_record.created_at
        )

    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=error_details)

@router.get("/", response_model=list[RoadmapRecordResponse])
def get_all_saved_roadmaps(skip: int = 0, limit: int = 20, db: Session = Depends(get_db)):
    """
    Endpoint for fetching previously saved roadmaps (History Feature)
    """
    records = db.query(RoadmapRecord).order_by(RoadmapRecord.created_at.desc()).offset(skip).limit(limit).all()
    
    # We must properly decode JSON column for Pydantic
    results = []
    for r in records:
        results.append(RoadmapRecordResponse(
            id=str(r.id),
            goal=r.goal,
            skill_level=r.skill_level,
            time_availability=r.time_availability,
            roadmap_data=json.loads(r.roadmap_data),
            created_at=r.created_at
        ))
        
    return results

@router.get("/{id}", response_model=RoadmapRecordResponse)
def get_roadmap_by_id(id: str, db: Session = Depends(get_db)):
    record = db.query(RoadmapRecord).filter(RoadmapRecord.id == id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Roadmap history log not found.")
        
    return RoadmapRecordResponse(
        id=str(record.id),
        goal=record.goal,
        skill_level=record.skill_level,
        time_availability=record.time_availability,
        roadmap_data=json.loads(record.roadmap_data),
        created_at=record.created_at
    )
