import express from "express";

import {
    createOrder,
    getAllOrders,
    getOrderById,
    getOrdersByUserId,
    updateOrderStatus
} from "@/controllers/orders-controller";

const ordersRouter = express.Router();

ordersRouter.get("/", getAllOrders);
ordersRouter.get("/:id", getOrderById);
ordersRouter.get("/user/:userId", getOrdersByUserId);
ordersRouter.post("/", createOrder);
ordersRouter.patch("/:id/status", updateOrderStatus);

export default ordersRouter;
