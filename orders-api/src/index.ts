import express from "express";
import type { NextFunction, Request, Response } from "express";
import swaggerJsdoc from "swagger-jsdoc";

import authRouter from "@/routers/auth-router";
import cartItemsRouter from "@/routers/cartItems-router";
import orderItemsRouter from "@/routers/orderItems-router";
import ordersRouter from "@/routers/orders-router";
import paymentsRouter from "@/routers/payments-router";
import productsRouter from "@/routers/products-router";
import shipmentsRouter from "@/routers/shipments-router";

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
app.use("/products", productsRouter);
app.use("/orders", ordersRouter);
app.use("/order-items", orderItemsRouter);
app.use("/payments", paymentsRouter);
app.use("/shipments", shipmentsRouter);
app.use("/cart-items", cartItemsRouter);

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
