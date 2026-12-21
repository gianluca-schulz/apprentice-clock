import datetime
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.report import UNIQUE_DATE_CONSTRAINT, Report
from app.schemas.report import ReportRequest, ReportUpdate


class ReportAlreadyExistsError(Exception):
    pass


class ReportNotFoundError(Exception):
    pass


async def create_report(session: AsyncSession, body: ReportRequest, user_id: UUID) -> Report:
    report = Report(user_id=user_id, date=body.date, title=body.title, description=body.description)

    session.add(report)
    try:
        await session.commit()
    except IntegrityError as error:
        await session.rollback()
        if UNIQUE_DATE_CONSTRAINT in str(error):
            raise ReportAlreadyExistsError from error
        raise
    return report


async def list_reports(
    session: AsyncSession,
    user_id: UUID,
    date_from: datetime.date | None = None,
    date_to: datetime.date | None = None,
    cursor: datetime.date | None = None,
    limit: int = 20,
) -> tuple[list[Report], datetime.date | None]:
    query = select(Report).where(Report.user_id == user_id).order_by(Report.date.desc())
    if date_from is not None:
        query = query.where(Report.date >= date_from)
    if date_to is not None:
        query = query.where(Report.date <= date_to)
    if cursor is not None:
        query = query.where(Report.date < cursor)
    query = query.limit(limit + 1)
    result = await session.scalars(query)
    rows = list(result.all())
    next_cursor = None
    if len(rows) > limit:
        rows = rows[:limit]
        next_cursor = rows[-1].date
    return rows, next_cursor


async def get_owned_report(session: AsyncSession, user_id: UUID, report_id: UUID) -> Report:
    query = select(Report).where(Report.user_id == user_id, Report.id == report_id)
    report = await session.scalar(query)
    if report is None:
        raise ReportNotFoundError
    return report


async def delete_report(session: AsyncSession, user_id: UUID, report_id: UUID) -> None:
    report = await get_owned_report(session=session, user_id=user_id, report_id=report_id)
    await session.delete(report)
    await session.commit()


async def update_report(session: AsyncSession, user_id: UUID, report_id: UUID, body: ReportUpdate) -> Report:
    changes = body.model_dump(exclude_unset=True)
    report = await get_owned_report(session=session, user_id=user_id, report_id=report_id)
    for field, value in changes.items():
        setattr(report, field, value)
    await session.commit()
    return report
