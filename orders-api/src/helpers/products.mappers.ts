import { ProductFilters } from "@/repos/abstract/products-repository";
import { ProductsQuerySchema } from "@/schemas/products.schema";

export function productQuerySchemaToFilters(
    query: ProductsQuerySchema
): ProductFilters {
    return {
        minPrice: query.minPrice,
        maxPrice: query.maxPrice,
        inStock: query.inStock,
        name: query.name
    };
}
