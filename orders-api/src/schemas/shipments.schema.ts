import { z } from "zod";

export const shipmentsQuerySchema = z.object({
    pageSize: z.number().int().min(1).optional(),
    offset: z.number().int().min(0).optional(),
    orderId: z.number().int().min(1).optional(),
    status: z.string().max(50).optional(),
    hasShipped: z.boolean().optional()
});

export type ShipmentsQuerySchema = z.infer<typeof shipmentsQuerySchema>;

export const createShipmentSchema = z.object({
    order_id: z.number().int().min(1),
    address: z.string().min(1),
    shipped_at: z.string().optional(),
    status: z.string().min(1).max(50)
});

export type CreateShipmentSchema = z.infer<typeof createShipmentSchema>;

export const updateShipmentSchema = z.object({
    address: z.string().min(1).optional(),
    shipped_at: z.string().optional(),
    status: z.string().min(1).max(50).optional()
});

export type UpdateShipmentSchema = z.infer<typeof updateShipmentSchema>;
