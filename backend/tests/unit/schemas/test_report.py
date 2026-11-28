import datetime

import pytest
from pydantic import ValidationError

from app.schemas.report import ReportRequest, ReportUpdate

FIXED_DATE = datetime.date(2026, 11, 25)


def test_valid_request_passes():
    request = ReportRequest(date=FIXED_DATE, title="testtitle", description="testdescription")
    assert request.date == FIXED_DATE
    assert request.title == "testtitle"
    assert request.description == "testdescription"


def test_missing_description_becomes_empty_space():
    request = ReportRequest(date=FIXED_DATE, title="testtitle")
    assert request.description == ""


def test_title_missing_becomes_empty_space():
    request = ReportRequest(date=FIXED_DATE)
    assert request.title == ""


@pytest.mark.parametrize(
    ("date"),
    [("fakedate"), ("25.11.2026"), ("2026-13-45")],
)
def test_invalid_date_gets_refused(date):
    with pytest.raises(ValidationError):
        ReportRequest(date=date, title="testtitle")


def test_missing_date_gets_refused():
    with pytest.raises(ValidationError):
        ReportRequest(title="testtitle")


def test_description_with_none_gets_refused():
    with pytest.raises(ValidationError):
        ReportRequest(date=FIXED_DATE, title="testtitle", description=None)


def test_nothing_sent_returns_empty_dict():
    update = ReportUpdate()
    assert update.model_dump(exclude_unset=True) == {}


def test_title_change():
    update = ReportUpdate(title="newtitle")
    assert update.model_dump(exclude_unset=True) == {"title": "newtitle"}


def test_empty_title():
    update = ReportUpdate(title="")
    assert update.model_dump(exclude_unset=True) == {"title": ""}


def test_all_field():
    update = ReportUpdate(title="newtitle", description="newdescription", date=FIXED_DATE)
    assert update.model_dump(exclude_unset=True) == {
        "title": "newtitle",
        "description": "newdescription",
        "date": FIXED_DATE,
    }


@pytest.mark.parametrize("field", ["title", "description", "date"])
def test_none_is_refused(field):
    with pytest.raises(ValidationError):
        ReportUpdate(**{field: None})


def test_invalid_date_throws_validation_error():
    with pytest.raises(ValidationError):
        ReportUpdate(date="abc")
