import type * as grpc from "@grpc/grpc-js";
import type { MessageTypeDefinition } from "@grpc/proto-loader";

import type {
    LoginRequest as _user_LoginRequest,
    LoginRequest__Output as _user_LoginRequest__Output
} from "./user/LoginRequest";
import type {
    RegisterRequest as _user_RegisterRequest,
    RegisterRequest__Output as _user_RegisterRequest__Output
} from "./user/RegisterRequest";
import type {
    User as _user_User,
    User__Output as _user_User__Output
} from "./user/User";
import type {
    UserServiceClient as _user_UserServiceClient,
    UserServiceDefinition as _user_UserServiceDefinition
} from "./user/UserService";
import type {
    UserWithToken as _user_UserWithToken,
    UserWithToken__Output as _user_UserWithToken__Output
} from "./user/UserWithToken";

type SubtypeConstructor<
    Constructor extends new (...args: any) => any,
    Subtype
> = {
    new (...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
    user: {
        LoginRequest: MessageTypeDefinition<
            _user_LoginRequest,
            _user_LoginRequest__Output
        >;
        RegisterRequest: MessageTypeDefinition<
            _user_RegisterRequest,
            _user_RegisterRequest__Output
        >;
        User: MessageTypeDefinition<_user_User, _user_User__Output>;
        UserService: SubtypeConstructor<
            typeof grpc.Client,
            _user_UserServiceClient
        > & { service: _user_UserServiceDefinition };
        UserWithToken: MessageTypeDefinition<
            _user_UserWithToken,
            _user_UserWithToken__Output
        >;
    };
}
