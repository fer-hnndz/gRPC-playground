import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import { Request, Response } from "express";
import path from "node:path";

import { UserServiceClient } from "@/protos/user/UserService";

const protoPath = path.resolve(__dirname, "../protos/services.proto");

const packageDef = protoLoader.loadSync(protoPath, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
});
const grpcObj = grpc.loadPackageDefinition(packageDef) as unknown as any;

const userPackage = grpcObj.user as any;
const UserService = userPackage.UserService;

export const userClient: UserServiceClient = new UserService(
    "localhost:50051",
    grpc.credentials.createInsecure()
);

export function postLoginHandler(req: Request, res: Response) {
    userClient.Login(
        {
            username: req.body.username,
            password_sha256: req.body.password
        },
        (err, response) => {
            if (err) {
                console.error("Error during Login gRPC call:", err);
                return res.status(401).json({ error: "Unauthorized" });
            }
            return res.status(200).json(response);
        }
    );
}

export function postRegisterHandler(req: Request, res: Response) {
    userClient.Register(
        {
            username: req.body.username,
            password_sha256: req.body.password
        },
        (err, response) => {
            if (err) {
                console.error("Error during Register gRPC call:", err);
                return res.status(400).json({ error: "Bad request" });
            }
            return res.status(201).json(response);
        }
    );
}
