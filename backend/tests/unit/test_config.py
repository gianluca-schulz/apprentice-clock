import pytest

from app.config import Settings


@pytest.mark.parametrize(
    ("cors_origin", "expected"),
    [
        ("http://localhost:3000", ["http://localhost:3000"]),
        ("http://localhost:3000, http://localhost:4000", ["http://localhost:3000", "http://localhost:4000"]),
        ("http://localhost:3000,http://localhost:4000", ["http://localhost:3000", "http://localhost:4000"]),
        ("http://localhost:3000,", ["http://localhost:3000"]),
        ("", []),
    ],
    ids=["one_origin", "spaced_around_comma", "two_origins", "trailing_comma", "empty_text"],
)
def test_allowed_origins_splits_and_cleans_the_setting(cors_origin, expected):
    settings = Settings(
        database_url="postgresql+psycopg://user:password@host:port/database",
        secret_key="change-this-before-deploying",
        token_expiration_days=1,
        cors_origins=cors_origin,
    )
    assert settings.allowed_origins == expected
