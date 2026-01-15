import { Request, Response } from "express";

import { orderQuerySchemaToFilters } from "@/helpers/orders.mappers";
import OrdersSQLiteRepository from "@/repos/orders-sqlite-repository";
import {
    createOrderSchema,
    ordersQuerySchema,
    updateOrderStatusSchema
} from "@/schemas/orders.schema";
import OrdersService from "@/services/orders-service";

import { OrdersQuery } from "./types/orders.types";

const ordersService = new OrdersService(new OrdersSQLiteRepository());

export async function getAllOrders(
    req: Request<{}, {}, {}, OrdersQuery>,
    res: Response
) {
    const zodResponse = await ordersQuerySchema.safeParseAsync(req.query);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid query parameters",
            details: zodResponse.error.errors
        });
    }

    const validatedQuery = zodResponse.data;
    const filters = orderQuerySchemaToFilters(validatedQuery);

    const orders = await ordersService.getAllPagedOrders(
        validatedQuery.pageSize,
        validatedQuery.offset,
        filters
    );
    const totalCount = await ordersService.getTotalOrdersCount();

    return res.status(200).json({
        items: orders,
        totalCount
    });
}

export async function getOrderById(
    req: Request<{ id: string }>,
    res: Response
) {
    const orderId = parseInt(req.params.id);

    if (isNaN(orderId)) {
        return res.status(400).json({
            error: "Invalid order ID"
        });
    }

    const order = await ordersService.getOrderById(orderId);

    if (!order) {
        return res.status(404).json({
            error: "Order not found"
        });
    }

    return res.status(200).json(order);
}

export async function getOrdersByUserId(
    req: Request<{ userId: string }>,
    res: Response
) {
    const userId = parseInt(req.params.userId);

    if (isNaN(userId)) {
        return res.status(400).json({
            error: "Invalid user ID"
        });
    }

    const orders = await ordersService.getOrdersByUserId(userId);

    return res.status(200).json({
        items: orders,
        totalCount: orders.length
    });
}

export async function createOrder(req: Request, res: Response) {
    const zodResponse = await createOrderSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid order data",
            details: zodResponse.error.errors
        });
    }

    const order = await ordersService.createOrder(zodResponse.data);

    return res.status(201).json(order);
}

export async function updateOrderStatus(
    req: Request<{ id: string }>,
    res: Response
) {
    const orderId = parseInt(req.params.id);

    if (isNaN(orderId)) {
        return res.status(400).json({
            error: "Invalid order ID"
        });
    }

    const zodResponse = await updateOrderStatusSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid status data",
            details: zodResponse.error.errors
        });
    }

    const order = await ordersService.updateOrderStatus(
        orderId,
        zodResponse.data.status
    );

    if (!order) {
        return res.status(404).json({
            error: "Order not found"
        });
    }

    return res.status(200).json(order);
}
