import express from "express";

import {
    createShipment,
    getAllShipments,
    getShipmentById,
    getShipmentsByOrderId,
    getShipmentsByStatus,
    updateShipment
} from "@/controllers/shipments-controller";

const shipmentsRouter = express.Router();

shipmentsRouter.get("/", getAllShipments);
shipmentsRouter.get("/:id", getShipmentById);
shipmentsRouter.get("/order/:orderId", getShipmentsByOrderId);
shipmentsRouter.get("/status/:status", getShipmentsByStatus);
shipmentsRouter.post("/", createShipment);
shipmentsRouter.patch("/:id", updateShipment);

export default shipmentsRouter;
