import { Request, Response } from "express";

import { productQuerySchemaToFilters } from "@/helpers/products.mappers";
import ProductsSQLiteRepository from "@/repos/products-sqlite-repository";
import {
    createProductSchema,
    productsQuerySchema
} from "@/schemas/products.schema";
import ProductsService from "@/services/products-service";

import { ProductsQuery } from "./types/products.types";

const productsService = new ProductsService(new ProductsSQLiteRepository());

export async function getAllProducts(
    req: Request<{}, {}, {}, ProductsQuery>,
    res: Response
) {
    const zodResponse = await productsQuerySchema.safeParseAsync(req.query);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid query parameters",
            details: zodResponse.error.errors
        });
    }

    const validatedQuery = zodResponse.data;
    const filters = productQuerySchemaToFilters(validatedQuery);

    const products = await productsService.getAllPagedProducts(
        validatedQuery.pageSize,
        validatedQuery.offset,
        filters
    );
    const totalCount = await productsService.getTotalProductsCount(filters);

    return res.status(200).json({
        items: products,
        totalCount
    });
}

export async function getProductById(
    req: Request<{ id: string }>,
    res: Response
) {
    const productId = parseInt(req.params.id);

    if (isNaN(productId)) {
        return res.status(400).json({
            error: "Invalid product ID"
        });
    }

    const product = await productsService.getProductById(productId);

    if (!product) {
        return res.status(404).json({
            error: "Product not found"
        });
    }

    return res.status(200).json(product);
}

export async function createProduct(req: Request, res: Response) {
    const zodResponse = await createProductSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid product data",
            details: zodResponse.error.errors
        });
    }

    const product = await productsService.createProduct(zodResponse.data);

    return res.status(201).json(product);
}
