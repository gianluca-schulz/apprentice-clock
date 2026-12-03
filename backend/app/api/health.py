from fastapi import APIRouter
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.dependencies.database import CurrentSession

router = APIRouter(tags=["health"])


@router.get("/health")
async def get_health(session: CurrentSession) -> dict[str, str]:
    try:
        await session.execute(text("SELECT 1"))
        state = "up"
    except SQLAlchemyError:
        state = "down"
    return {"backend": "up", "database": state}
