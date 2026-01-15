import express from "express";

import {
    createOrderItem,
    getAllOrderItems,
    getOrderItemById,
    getOrderItemsByOrderId,
    getOrderItemsByProductId
} from "@/controllers/orderItems-controller";

const orderItemsRouter = express.Router();

orderItemsRouter.get("/", getAllOrderItems);
orderItemsRouter.get("/:id", getOrderItemById);
orderItemsRouter.get("/order/:orderId", getOrderItemsByOrderId);
orderItemsRouter.get("/product/:productId", getOrderItemsByProductId);
orderItemsRouter.post("/", createOrderItem);

export default orderItemsRouter;
