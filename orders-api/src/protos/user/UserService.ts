// Original file: src/protos/services.proto
import type * as grpc from "@grpc/grpc-js";
import type { MethodDefinition } from "@grpc/proto-loader";

import type {
    LoginRequest as _user_LoginRequest,
    LoginRequest__Output as _user_LoginRequest__Output
} from "./LoginRequest";
import type {
    RegisterRequest as _user_RegisterRequest,
    RegisterRequest__Output as _user_RegisterRequest__Output
} from "./RegisterRequest";
import type {
    User as _user_User,
    User__Output as _user_User__Output
} from "./User";
import type {
    UserWithToken as _user_UserWithToken,
    UserWithToken__Output as _user_UserWithToken__Output
} from "./UserWithToken";

export interface UserServiceClient extends grpc.Client {
    Login(
        argument: _user_LoginRequest,
        metadata: grpc.Metadata,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;
    Login(
        argument: _user_LoginRequest,
        metadata: grpc.Metadata,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;
    Login(
        argument: _user_LoginRequest,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;
    Login(
        argument: _user_LoginRequest,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;
    login(
        argument: _user_LoginRequest,
        metadata: grpc.Metadata,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;
    login(
        argument: _user_LoginRequest,
        metadata: grpc.Metadata,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;
    login(
        argument: _user_LoginRequest,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;
    login(
        argument: _user_LoginRequest,
        callback: grpc.requestCallback<_user_UserWithToken__Output>
    ): grpc.ClientUnaryCall;

    Register(
        argument: _user_RegisterRequest,
        metadata: grpc.Metadata,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
    Register(
        argument: _user_RegisterRequest,
        metadata: grpc.Metadata,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
    Register(
        argument: _user_RegisterRequest,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
    Register(
        argument: _user_RegisterRequest,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
    register(
        argument: _user_RegisterRequest,
        metadata: grpc.Metadata,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
    register(
        argument: _user_RegisterRequest,
        metadata: grpc.Metadata,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
    register(
        argument: _user_RegisterRequest,
        options: grpc.CallOptions,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
    register(
        argument: _user_RegisterRequest,
        callback: grpc.requestCallback<_user_User__Output>
    ): grpc.ClientUnaryCall;
}

export interface UserServiceHandlers extends grpc.UntypedServiceImplementation {
    Login: grpc.handleUnaryCall<
        _user_LoginRequest__Output,
        _user_UserWithToken
    >;

    Register: grpc.handleUnaryCall<_user_RegisterRequest__Output, _user_User>;
}

export interface UserServiceDefinition extends grpc.ServiceDefinition {
    Login: MethodDefinition<
        _user_LoginRequest,
        _user_UserWithToken,
        _user_LoginRequest__Output,
        _user_UserWithToken__Output
    >;
    Register: MethodDefinition<
        _user_RegisterRequest,
        _user_User,
        _user_RegisterRequest__Output,
        _user_User__Output
    >;
}
