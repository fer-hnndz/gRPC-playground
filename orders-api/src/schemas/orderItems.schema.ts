import { z } from "zod";

export const orderItemsQuerySchema = z.object({
    pageSize: z.number().int().min(1).optional(),
    offset: z.number().int().min(0).optional(),
    orderId: z.number().int().min(1).optional(),
    productId: z.number().int().min(1).optional(),
    minPrice: z.number().min(0).optional(),
    maxPrice: z.number().min(0).optional(),
    minQuantity: z.number().int().min(0).optional()
});

export type OrderItemsQuerySchema = z.infer<typeof orderItemsQuerySchema>;

export const createOrderItemSchema = z.object({
    order_id: z.number().int().min(1),
    product_id: z.number().int().min(1),
    quantity: z.number().int().min(1),
    price: z.number().min(0)
});

export type CreateOrderItemSchema = z.infer<typeof createOrderItemSchema>;
