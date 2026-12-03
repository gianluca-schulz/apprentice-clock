from fastapi.testclient import TestClient


def test_cors_header_is_set_for_an_allowed_origin(client: TestClient):
    response = client.get("/api/v1/health", headers={"Origin": "http://localhost:3000"})
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"


def test_cors_header_is_missing_for_an_unknown_origin(client: TestClient):
    response = client.get("/api/v1/health", headers={"Origin": "http://localhost:4000"})
    assert response.status_code == 200
    assert "access-control-allow-origin" not in response.headers


def test_cors_preflight_is_allowed_for_the_webapp(client: TestClient):
    response = client.options(
        "/api/v1/reports",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "authorization,content-type",
        },
    )
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "http://localhost:3000"
    assert "authorization" in response.headers["access-control-allow-headers"].lower()
    assert "content-type" in response.headers["access-control-allow-headers"].lower()
