import { z } from "zod";

export const cartItemsQuerySchema = z.object({
    pageSize: z.number().int().min(1).optional(),
    offset: z.number().int().min(0).optional(),
    userId: z.number().int().min(1).optional(),
    productId: z.number().int().min(1).optional(),
    minQuantity: z.number().int().min(0).optional()
});

export type CartItemsQuerySchema = z.infer<typeof cartItemsQuerySchema>;

export const createCartItemSchema = z.object({
    user_id: z.number().int().min(1),
    product_id: z.number().int().min(1),
    quantity: z.number().int().min(1)
});

export type CreateCartItemSchema = z.infer<typeof createCartItemSchema>;

export const updateCartItemSchema = z.object({
    quantity: z.number().int().min(1)
});

export type UpdateCartItemSchema = z.infer<typeof updateCartItemSchema>;
