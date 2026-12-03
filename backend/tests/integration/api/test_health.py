from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError

from app.dependencies.database import get_session


def test_health_endpoint_reports_backend_and_database_up(client: TestClient):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"backend": "up", "database": "up"}


class BrokenSession:
    async def execute(self, *args, **kwargs):
        raise SQLAlchemyError("database is down")


def test_health_endpoint_reports_database_down_when_the_query_fails(client: TestClient):
    async def broken_session():
        yield BrokenSession()

    client.app.dependency_overrides[get_session] = broken_session
    try:
        response = client.get("/api/v1/health")
    finally:
        client.app.dependency_overrides.clear()

    assert response.status_code == 200
    assert response.json() == {"backend": "up", "database": "down"}
