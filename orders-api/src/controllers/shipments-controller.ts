import { Request, Response } from "express";

import { shipmentQuerySchemaToFilters } from "@/helpers/shipments.mappers";
import ShipmentsSQLiteRepository from "@/repos/shipments-sqlite-repository";
import {
    createShipmentSchema,
    shipmentsQuerySchema,
    updateShipmentSchema
} from "@/schemas/shipments.schema";
import ShipmentsService from "@/services/shipments-service";

import { ShipmentsQuery } from "./types/shipments.types";

const shipmentsService = new ShipmentsService(new ShipmentsSQLiteRepository());

export async function getAllShipments(
    req: Request<{}, {}, {}, ShipmentsQuery>,
    res: Response
) {
    const zodResponse = await shipmentsQuerySchema.safeParseAsync(req.query);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid query parameters",
            details: zodResponse.error.errors
        });
    }

    const validatedQuery = zodResponse.data;
    const filters = shipmentQuerySchemaToFilters(validatedQuery);

    const shipments = await shipmentsService.getAllPagedShipments(
        validatedQuery.pageSize,
        validatedQuery.offset,
        filters
    );
    const totalCount = await shipmentsService.getTotalShipmentsCount();

    return res.status(200).json({
        items: shipments,
        totalCount
    });
}

export async function getShipmentById(
    req: Request<{ id: string }>,
    res: Response
) {
    const shipmentId = parseInt(req.params.id);

    if (isNaN(shipmentId)) {
        return res.status(400).json({
            error: "Invalid shipment ID"
        });
    }

    const shipment = await shipmentsService.getShipmentById(shipmentId);

    if (!shipment) {
        return res.status(404).json({
            error: "Shipment not found"
        });
    }

    return res.status(200).json(shipment);
}

export async function getShipmentsByOrderId(
    req: Request<{ orderId: string }>,
    res: Response
) {
    const orderId = parseInt(req.params.orderId);

    if (isNaN(orderId)) {
        return res.status(400).json({
            error: "Invalid order ID"
        });
    }

    const shipments = await shipmentsService.getShipmentsByOrderId(orderId);

    return res.status(200).json({
        items: shipments,
        totalCount: shipments.length
    });
}

export async function getShipmentsByStatus(
    req: Request<{ status: string }>,
    res: Response
) {
    const status = req.params.status;

    const shipments = await shipmentsService.getShipmentsByStatus(status);

    return res.status(200).json({
        items: shipments,
        totalCount: shipments.length
    });
}

export async function createShipment(req: Request, res: Response) {
    const zodResponse = await createShipmentSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid shipment data",
            details: zodResponse.error.errors
        });
    }

    const shipment = await shipmentsService.createShipment(zodResponse.data);

    return res.status(201).json(shipment);
}

export async function updateShipment(
    req: Request<{ id: string }>,
    res: Response
) {
    const shipmentId = parseInt(req.params.id);

    if (isNaN(shipmentId)) {
        return res.status(400).json({
            error: "Invalid shipment ID"
        });
    }

    const zodResponse = await updateShipmentSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid shipment data",
            details: zodResponse.error.errors
        });
    }

    const shipment = await shipmentsService.updateShipment(
        shipmentId,
        zodResponse.data
    );

    if (!shipment) {
        return res.status(404).json({
            error: "Shipment not found"
        });
    }

    return res.status(200).json(shipment);
}
