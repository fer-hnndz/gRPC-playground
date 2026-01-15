import { z } from "zod";

export const productsQuerySchema = z.object({
    pageSize: z.number().int().min(1).optional(),
    offset: z.number().int().min(0).optional(),
    minPrice: z.number().min(0).optional(),
    maxPrice: z.number().min(0).optional(),
    inStock: z.boolean().optional(),
    name: z.string().max(255).optional()
});

export type ProductsQuerySchema = z.infer<typeof productsQuerySchema>;

export const createProductSchema = z.object({
    name: z.string().min(1).max(255),
    description: z.string(),
    price: z.number().min(0),
    stock: z.number().int().min(0)
});

export type CreateProductSchema = z.infer<typeof createProductSchema>;

export const updateProductSchema = z.object({
    name: z.string().min(1).max(255).optional(),
    description: z.string().optional(),
    price: z.number().min(0).optional(),
    stock: z.number().int().min(0).optional()
});

export type UpdateProductSchema = z.infer<typeof updateProductSchema>;
