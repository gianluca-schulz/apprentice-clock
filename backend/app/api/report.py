import datetime
from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, HTTPException, Query, status

from app.dependencies.auth import CurrentUser
from app.dependencies.database import CurrentSession
from app.schemas.report import ReportPage, ReportRequest, ReportResponse, ReportUpdate
from app.services.report import (
    ReportAlreadyExistsError,
    ReportNotFoundError,
    create_report,
    delete_report,
    get_owned_report,
    list_reports,
    update_report,
)

router = APIRouter(prefix="/reports", tags=["reports"])


REPORT_NOT_FOUND_DETAIL = "report was not found"
REPORT_ALREADY_EXISTS_DETAIL = "report for this date already exists"


@router.post("", status_code=status.HTTP_201_CREATED)
async def post_report(session: CurrentSession, body: ReportRequest, user: CurrentUser) -> ReportResponse:
    try:
        report = await create_report(session=session, body=body, user_id=user.id)
    except ReportAlreadyExistsError:
        raise HTTPException(status.HTTP_409_CONFLICT, detail=REPORT_ALREADY_EXISTS_DETAIL)
    return ReportResponse.model_validate(report)


@router.get("", status_code=status.HTTP_200_OK)
async def get_reports(
    session: CurrentSession,
    user: CurrentUser,
    date_to: Annotated[datetime.date | None, Query(alias="to")] = None,
    cursor: datetime.date | None = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
    date_from: Annotated[datetime.date | None, Query(alias="from")] = None,
) -> ReportPage:
    reports, next_cursor = await list_reports(
        session=session, user_id=user.id, date_to=date_to, cursor=cursor, limit=limit, date_from=date_from
    )
    return ReportPage(items=[ReportResponse.model_validate(report) for report in reports], next_cursor=next_cursor)


@router.get("/{report_id}", status_code=status.HTTP_200_OK)
async def get_single_report(session: CurrentSession, user: CurrentUser, report_id: UUID) -> ReportResponse:
    try:
        report = await get_owned_report(session=session, user_id=user.id, report_id=report_id)
    except ReportNotFoundError:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail=REPORT_NOT_FOUND_DETAIL)
    return ReportResponse.model_validate(report)


@router.delete("/{report_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user_report(session: CurrentSession, user: CurrentUser, report_id: UUID) -> None:
    try:
        await delete_report(session=session, user_id=user.id, report_id=report_id)
    except ReportNotFoundError:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail=REPORT_NOT_FOUND_DETAIL)


@router.patch("/{report_id}", status_code=status.HTTP_200_OK)
async def patch_user_report(
    session: CurrentSession, user: CurrentUser, report_id: UUID, body: ReportUpdate
) -> ReportResponse:
    try:
        report = await update_report(session=session, user_id=user.id, report_id=report_id, body=body)
    except ReportNotFoundError:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail=REPORT_NOT_FOUND_DETAIL)
    return ReportResponse.model_validate(report)
