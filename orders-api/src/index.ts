import express from "express";
import type { NextFunction, Request, Response } from "express";
import path from "node:path";
import swaggerJsdoc from "swagger-jsdoc";

import authRouter from "@/routers/auth-router";
import cartItemsRouter from "@/routers/cartItems-router";
import orderItemsRouter from "@/routers/orderItems-router";
import ordersRouter from "@/routers/orders-router";
import paymentsRouter from "@/routers/payments-router";
import productsRouter from "@/routers/products-router";
import shipmentsRouter from "@/routers/shipments-router";

import { apiReference } from "@scalar/express-api-reference";

import openapi from "../openapi.json";

const app = express();

app.use(
    "/scalar",
    apiReference({
        url: "/openapi.json"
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

app.get("/openapi.json", (req: Request, res: Response) => {
    return res.status(200).send(openapi);
});

app.listen(3000, () => {
    console.log("Orders API listening on port 3000.");
});
