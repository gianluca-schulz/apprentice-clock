import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, field_validator


class ReportRequest(BaseModel):
    date: datetime.date
    title: str = ""
    description: str = ""


class ReportResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    user_id: UUID
    date: datetime.date
    title: str
    description: str


class ReportPage(BaseModel):
    items: list[ReportResponse]
    next_cursor: datetime.date | None


class ReportUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    title: str | None = None
    description: str | None = None

    @field_validator("title", "description")
    @classmethod
    def refuse_null(cls, value):
        if value is None:
            raise ValueError("must not be null")
        return value
