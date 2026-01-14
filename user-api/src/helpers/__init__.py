import hashlib
import os
from typing import TypedDict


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


def verify_password(key: str, salt: str, provided_password: str) -> bool:
    new_key = hashlib.scrypt(
        provided_password.encode(),
        salt=bytes.fromhex(salt),
        n=2**14,
        r=8,
        p=1,
        dklen=32,
    ).hex()

    return new_key == key


def create_session_token() -> str:
    return os.urandom(24).hex()
