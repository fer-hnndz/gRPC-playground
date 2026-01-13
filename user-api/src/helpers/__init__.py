from typing import TypedDict
import hashlib
import os


class SortingFormat(TypedDict):
    sort_by: str
    descending: bool


class FilterFormat(TypedDict):
    field: str
    value: str


class _PasswordHash(TypedDict):
    salt: str
    key: str


def hash_password(password: str) -> _PasswordHash:
    salt = os.urandom(16)

    key = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)
    return {"salt": salt.hex(), "key": key.hex()}


def verify_password(stored: _PasswordHash, provided_password: str) -> bool:
    salt = bytes.fromhex(stored["salt"])
    stored_key = stored["key"]

    new_key = hashlib.scrypt(
        provided_password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32
    ).hex()

    return new_key == stored_key


def create_session_token() -> str:
    return os.urandom(24).hex()
