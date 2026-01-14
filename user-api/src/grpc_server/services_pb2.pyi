from typing import ClassVar as _ClassVar
from typing import Optional as _Optional

from google.protobuf import descriptor as _descriptor
from google.protobuf import message as _message

DESCRIPTOR: _descriptor.FileDescriptor

class LoginRequest(_message.Message):
    __slots__ = ("username", "password_sha256")
    USERNAME_FIELD_NUMBER: _ClassVar[int]
    PASSWORD_SHA256_FIELD_NUMBER: _ClassVar[int]
    username: str
    password_sha256: str
    def __init__(
        self, username: _Optional[str] = ..., password_sha256: _Optional[str] = ...
    ) -> None: ...

class RegisterRequest(_message.Message):
    __slots__ = ("username", "password_sha256")
    USERNAME_FIELD_NUMBER: _ClassVar[int]
    PASSWORD_SHA256_FIELD_NUMBER: _ClassVar[int]
    username: str
    password_sha256: str
    def __init__(
        self, username: _Optional[str] = ..., password_sha256: _Optional[str] = ...
    ) -> None: ...

class User(_message.Message):
    __slots__ = ("id", "username")
    ID_FIELD_NUMBER: _ClassVar[int]
    USERNAME_FIELD_NUMBER: _ClassVar[int]
    id: int
    username: str
    def __init__(
        self, id: _Optional[int] = ..., username: _Optional[str] = ...
    ) -> None: ...

class UserWithToken(_message.Message):
    __slots__ = ("id", "username", "token", "expires_at")
    ID_FIELD_NUMBER: _ClassVar[int]
    USERNAME_FIELD_NUMBER: _ClassVar[int]
    TOKEN_FIELD_NUMBER: _ClassVar[int]
    EXPIRES_AT_FIELD_NUMBER: _ClassVar[int]
    id: int
    username: str
    token: str
    expires_at: str
    def __init__(
        self,
        id: _Optional[int] = ...,
        username: _Optional[str] = ...,
        token: _Optional[str] = ...,
        expires_at: _Optional[str] = ...,
    ) -> None: ...
