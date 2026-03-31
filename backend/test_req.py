import asyncio
from app.api.routers import roadmap
from app.schemas.roadmap import RoadmapRequest
from app.db.database import SessionLocal
import traceback

async def main():
    try:
        req = RoadmapRequest(goal='test', skill_level='Beginner', time_availability='6 months')
        db = SessionLocal()
        result = await roadmap.generate_and_save_roadmap(req, db)
        print("Success:", result)
    except Exception as e:
        print("Exception caught:")
        traceback.print_exc()

if __name__ == '__main__':
    asyncio.run(main())
