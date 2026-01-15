import { Request, Response } from "express";

import { paymentQuerySchemaToFilters } from "@/helpers/payments.mappers";
import PaymentsSQLiteRepository from "@/repos/payments-sqlite-repository";
import {
    createPaymentSchema,
    paymentsQuerySchema,
    updatePaymentStatusSchema
} from "@/schemas/payments.schema";
import PaymentsService from "@/services/payments-service";

import { PaymentsQuery } from "./types/payments.types";

const paymentsService = new PaymentsService(new PaymentsSQLiteRepository());

export async function getAllPayments(
    req: Request<{}, {}, {}, PaymentsQuery>,
    res: Response
) {
    const zodResponse = await paymentsQuerySchema.safeParseAsync(req.query);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid query parameters",
            details: zodResponse.error.errors
        });
    }

    const validatedQuery = zodResponse.data;
    const filters = paymentQuerySchemaToFilters(validatedQuery);

    const payments = await paymentsService.getAllPagedPayments(
        validatedQuery.pageSize,
        validatedQuery.offset,
        filters
    );
    const totalCount = await paymentsService.getTotalPaymentsCount();

    return res.status(200).json({
        items: payments,
        totalCount
    });
}

export async function getPaymentById(
    req: Request<{ id: string }>,
    res: Response
) {
    const paymentId = parseInt(req.params.id);

    if (isNaN(paymentId)) {
        return res.status(400).json({
            error: "Invalid payment ID"
        });
    }

    const payment = await paymentsService.getPaymentById(paymentId);

    if (!payment) {
        return res.status(404).json({
            error: "Payment not found"
        });
    }

    return res.status(200).json(payment);
}

export async function getPaymentsByOrderId(
    req: Request<{ orderId: string }>,
    res: Response
) {
    const orderId = parseInt(req.params.orderId);

    if (isNaN(orderId)) {
        return res.status(400).json({
            error: "Invalid order ID"
        });
    }

    const payments = await paymentsService.getPaymentsByOrderId(orderId);

    return res.status(200).json({
        items: payments,
        totalCount: payments.length
    });
}

export async function getPaymentsByMethod(
    req: Request<{ method: string }>,
    res: Response
) {
    const method = req.params.method;

    const payments = await paymentsService.getPaymentsByMethod(method);

    return res.status(200).json({
        items: payments,
        totalCount: payments.length
    });
}

export async function getPaymentsByStatus(
    req: Request<{ status: string }>,
    res: Response
) {
    const status = req.params.status;

    const payments = await paymentsService.getPaymentsByStatus(status);

    return res.status(200).json({
        items: payments,
        totalCount: payments.length
    });
}

export async function createPayment(req: Request, res: Response) {
    const zodResponse = await createPaymentSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid payment data",
            details: zodResponse.error.errors
        });
    }

    const payment = await paymentsService.createPayment(zodResponse.data);

    return res.status(201).json(payment);
}

export async function updatePaymentStatus(
    req: Request<{ id: string }>,
    res: Response
) {
    const paymentId = parseInt(req.params.id);

    if (isNaN(paymentId)) {
        return res.status(400).json({
            error: "Invalid payment ID"
        });
    }

    const zodResponse = await updatePaymentStatusSchema.safeParseAsync(
        req.body
    );

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid status data",
            details: zodResponse.error.errors
        });
    }

    const payment = await paymentsService.updatePaymentStatus(
        paymentId,
        zodResponse.data.status
    );

    if (!payment) {
        return res.status(404).json({
            error: "Payment not found"
        });
    }

    return res.status(200).json(payment);
}
