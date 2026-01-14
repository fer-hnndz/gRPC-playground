import express from "express";
import type { NextFunction, Request, Response } from "express";
import swaggerJsdoc from "swagger-jsdoc";

import authRouter from "@/routers/auth-router";

import { apiReference } from "@scalar/express-api-reference";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Orders API (gRPC Playground)",
            version: "1.0.0"
        }
    },
    apis: ["./src/routers/*.ts"]
};

const openApiSpec = swaggerJsdoc(options);

const app = express();

app.use(
    "/scalar",
    apiReference({
        content: openApiSpec
    })
);
app.use(express.json());
app.use(authRouter);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    const isProd = process.env.NODE_ENV === "production";

    console.error(err);

    res.status(500).json({
        message: isProd ? "Internal server error" : err.message
    });
});

app.listen(3000, () => {
    console.log("Orders API listening on port 3000.");
});
