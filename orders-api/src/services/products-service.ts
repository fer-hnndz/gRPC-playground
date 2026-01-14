import { ProductBody, ProductInsert } from "@/db/types";
import ProductsRepository, { ProductFilters } from "@/repos/interfaces/products-repository-interface";

export default class ProductsService {
    private repository: ProductsRepository;

    constructor(_repository: ProductsRepository) {
        this.repository = _repository;
    }

    /**
     * Returns all products in a paged format.
     * @param pageSize The number of products to return. Defaults to 20.
     * @param offset The number of products to skip. Defaults to 0.
     * @param filters Optional filters to apply to the product query.
     * @returns A promise that resolves to an array of products.
     */
    async function getAllPagedProducts(
        pageSize?: number,
        offset?: number,
        filters?: ProductFilters
    ): Promise<Array<any>> {
        
    }

    /**
     * Returns the total count of products.
     * @returns A promise that resolves to the total number of products.
     */
    async function getTotalProductsCount(): Promise<number>;

    /**
     * Returns a product by its ID.
     * @param productId The ID of the product to retrieve.
     * @returns A promise that results in the product if found, otherwise null.
     */
    async function getProductById(productId: number): Promise<any | null>;

    /**
     * Creates a new product with the specified data.
     * @param productData The data of the product to create.
     * @returns A promise that resolves to the created product.
     */
    async function createProduct(productData: ProductInsert): Promise<ProductBody>;
}
