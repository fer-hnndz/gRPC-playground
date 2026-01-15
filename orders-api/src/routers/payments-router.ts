import express from "express";

import {
    createPayment,
    getAllPayments,
    getPaymentById,
    getPaymentsByMethod,
    getPaymentsByOrderId,
    getPaymentsByStatus,
    updatePaymentStatus
} from "@/controllers/payments-controller";

const paymentsRouter = express.Router();

paymentsRouter.get("/", getAllPayments);
paymentsRouter.get("/:id", getPaymentById);
paymentsRouter.get("/order/:orderId", getPaymentsByOrderId);
paymentsRouter.get("/method/:method", getPaymentsByMethod);
paymentsRouter.get("/status/:status", getPaymentsByStatus);
paymentsRouter.post("/", createPayment);
paymentsRouter.patch("/:id/status", updatePaymentStatus);

export default paymentsRouter;
