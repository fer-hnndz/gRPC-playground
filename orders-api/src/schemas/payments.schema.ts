import { z } from "zod";

export const paymentsQuerySchema = z.object({
    pageSize: z.number().int().min(1).optional(),
    offset: z.number().int().min(0).optional(),
    orderId: z.number().int().min(1).optional(),
    paymentMethod: z.string().max(50).optional(),
    status: z.string().max(50).optional(),
    minAmount: z.number().min(0).optional(),
    maxAmount: z.number().min(0).optional()
});

export type PaymentsQuerySchema = z.infer<typeof paymentsQuerySchema>;

export const createPaymentSchema = z.object({
    order_id: z.number().int().min(1),
    amount: z.number().min(0),
    payment_method: z.string().min(1).max(50),
    status: z.string().min(1).max(50)
});

export type CreatePaymentSchema = z.infer<typeof createPaymentSchema>;

export const updatePaymentStatusSchema = z.object({
    status: z.string().min(1).max(50)
});

export type UpdatePaymentStatusSchema = z.infer<
    typeof updatePaymentStatusSchema
>;
