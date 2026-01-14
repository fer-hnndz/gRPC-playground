import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import express from "express";
import path from "node:path";

import { UserServiceClient } from "@/protos/user/UserService";

const authRouter = express.Router();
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

/**
 * @openapi
 * /login:
 *  post:
 *      description: Logs in a user with their credentials.
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                username:
 *                  type: string
 *                password:
 *                  type: string
 *      responses:
 *        200:
 *          description: Successful login
 *          content:
 *            application/json:
 *              schema:
 *                type: object
 *                properties:
 *                          id:
 *                              type: string
 *                          username:
 *                              type: string
 *                          token:
 *                              type: string
 *                          expires_at:
 *                              type: string
 *                              format: date-time
 *        401:
 *          description: Unauthorized
 *
 */
authRouter.post("/login", (req, res) => {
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
});

/**
 * @openapi
 * /register:
 *  post:
 *     description: Registers a new user.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 username:
 *                   type: string
 *       400:
 *         description: Bad request
 */

authRouter.post("/register", (req, res) => {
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
});

authRouter.post("/logout", (req, res) => {
    throw Error("Not implemented. Should use grpc client to auth service");
});

export default authRouter;
