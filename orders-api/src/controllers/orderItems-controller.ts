import { Request, Response } from "express";

import { orderItemQuerySchemaToFilters } from "@/helpers/orderItems.mappers";
import OrderItemsSQLiteRepository from "@/repos/orderItems-sqlite-repository";
import {
    createOrderItemSchema,
    orderItemsQuerySchema
} from "@/schemas/orderItems.schema";
import OrderItemsService from "@/services/orderItems-service";

import { OrderItemsQuery } from "./types/orderItems.types";

const orderItemsService = new OrderItemsService(
    new OrderItemsSQLiteRepository()
);

export async function getAllOrderItems(
    req: Request<{}, {}, {}, OrderItemsQuery>,
    res: Response
) {
    const zodResponse = await orderItemsQuerySchema.safeParseAsync(req.query);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid query parameters",
            details: zodResponse.error.errors
        });
    }

    const validatedQuery = zodResponse.data;
    const filters = orderItemQuerySchemaToFilters(validatedQuery);

    const orderItems = await orderItemsService.getAllPagedOrderItems(
        validatedQuery.pageSize,
        validatedQuery.offset,
        filters
    );
    const totalCount = await orderItemsService.getTotalOrderItemsCount();

    return res.status(200).json({
        items: orderItems,
        totalCount
    });
}

export async function getOrderItemById(
    req: Request<{ id: string }>,
    res: Response
) {
    const orderItemId = parseInt(req.params.id);

    if (isNaN(orderItemId)) {
        return res.status(400).json({
            error: "Invalid order item ID"
        });
    }

    const orderItem = await orderItemsService.getOrderItemById(orderItemId);

    if (!orderItem) {
        return res.status(404).json({
            error: "Order item not found"
        });
    }

    return res.status(200).json(orderItem);
}

export async function getOrderItemsByOrderId(
    req: Request<{ orderId: string }>,
    res: Response
) {
    const orderId = parseInt(req.params.orderId);

    if (isNaN(orderId)) {
        return res.status(400).json({
            error: "Invalid order ID"
        });
    }

    const orderItems = await orderItemsService.getOrderItemsByOrderId(orderId);

    return res.status(200).json({
        items: orderItems,
        totalCount: orderItems.length
    });
}

export async function getOrderItemsByProductId(
    req: Request<{ productId: string }>,
    res: Response
) {
    const productId = parseInt(req.params.productId);

    if (isNaN(productId)) {
        return res.status(400).json({
            error: "Invalid product ID"
        });
    }

    const orderItems =
        await orderItemsService.getOrderItemsByProductId(productId);

    return res.status(200).json({
        items: orderItems,
        totalCount: orderItems.length
    });
}

export async function createOrderItem(req: Request, res: Response) {
    const zodResponse = await createOrderItemSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid order item data",
            details: zodResponse.error.errors
        });
    }

    const orderItem = await orderItemsService.createOrderItem(zodResponse.data);

    return res.status(201).json(orderItem);
}
