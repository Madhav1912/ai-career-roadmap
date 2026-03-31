import asyncio
from app.services.llm_service import LLMService
from app.db.database import SessionLocal
from app.schemas.roadmap import RoadmapResponseData
from app.models.roadmap import RoadmapRecord

async def test():
    db = SessionLocal()
    try:
        print("Calling LLM...")
        roadmap_json = await LLMService.generate_career_roadmap("full stack developer", "Advanced", "1 year (Comprehensive)")
        print(roadmap_json)
        roadmap_parsed = RoadmapResponseData(**roadmap_json)
        new_record = RoadmapRecord(
            goal="full stack developer",
            skill_level="Advanced",
            time_availability="1 year (Comprehensive)",
            roadmap_data=roadmap_parsed.model_dump_json() # DB saves payload
        )
        print("Saving to DB...")
        db.add(new_record)
        db.commit()
        print("Saved!")
    except Exception as e:
        print(f"Exception: {e}")
        import traceback
        traceback.print_exc()

asyncio.run(test())
