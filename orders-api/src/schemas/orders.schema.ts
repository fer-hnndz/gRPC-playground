import { z } from "zod";

export const ordersQuerySchema = z.object({
    pageSize: z.number().int().min(1).optional(),
    offset: z.number().int().min(0).optional(),
    userId: z.number().int().min(1).optional(),
    status: z.string().max(50).optional(),
    minAmount: z.number().min(0).optional(),
    maxAmount: z.number().min(0).optional()
});

export type OrdersQuerySchema = z.infer<typeof ordersQuerySchema>;

export const createOrderSchema = z.object({
    user_id: z.number().int().min(1),
    total_amount: z.number().min(0),
    status: z.string().min(1).max(50)
});

export type CreateOrderSchema = z.infer<typeof createOrderSchema>;

export const updateOrderStatusSchema = z.object({
    status: z.string().min(1).max(50)
});

export type UpdateOrderStatusSchema = z.infer<typeof updateOrderStatusSchema>;
