import { productsTable } from "@/db/schema";

export type ProductFilters = {
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    name?: string;
};

export type ProductBody = typeof productsTable.$inferSelect;
export type ProductInsert = typeof productsTable.$inferInsert;

export default abstract class ProductsRepository {
    /**
     * Returns all products in a paged format.
     * @param pageSize The number of products to return. Defaults to 20.
     * @param offset The number of products to skip. Defaults to 0.
     * @param filters Optional filters to apply to the product query.
     * @returns A promise that resolves to an array of products.
     */
    abstract getAllPagedProducts(
        pageSize?: number,
        offset?: number,
        filters?: ProductFilters
    ): Promise<Array<any>>;

    /**
     * Returns the total count of products.
     * @returns A promise that resolves to the total number of products.
     */
    abstract getTotalProductsCount(): Promise<number>;

    /**
     * Returns a product by its ID.
     * @param productId The ID of the product to retrieve.
     * @returns A promise that results in the product if found, otherwise null.
     */
    abstract getProductById(productId: number): Promise<any | null>;

    /**
     * Creates a new product with the specified data.
     * @param productData The data of the product to create.
     * @returns A promise that resolves to the created product.
     */
    abstract createProduct(productData: ProductInsert): Promise<ProductBody>;
}
