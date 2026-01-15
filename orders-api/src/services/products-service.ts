import { ProductBody, ProductInsert } from "@/db/types";
import AbstractProductsRepository, {
    ProductFilters
} from "@/repos/abstract/products-repository";

export default class ProductsService {
    private repository: AbstractProductsRepository;

    constructor(_repository: AbstractProductsRepository) {
        this.repository = _repository;
    }

    /**
     * Returns all products in a paged format.
     * @param pageSize The number of products to return. Defaults to 20.
     * @param offset The number of products to skip. Defaults to 0.
     * @param filters Optional filters to apply to the product query.
     * @returns A promise that resolves to an array of products.
     */
    async getAllPagedProducts(
        this: ProductsService,
        pageSize?: number,
        offset?: number,
        filters?: ProductFilters
    ): Promise<Array<ProductBody>> {
        return await this.repository.getAllPagedProducts(
            pageSize,
            offset,
            filters
        );
    }

    /**
     * Returns the total count of products.
     * @returns A promise that resolves to the total number of products.
     */
    async getTotalProductsCount(filters?: ProductFilters): Promise<number> {
        return await this.repository.getTotalProductsCount(filters);
    }

    /**
     * Returns a product by its ID.
     * @param productId The ID of the product to retrieve.
     * @returns A promise that results in the product if found, otherwise null.
     */
    async getProductById(productId: number): Promise<any | null> {
        return await this.repository.getProductById(productId);
    }

    /**
     * Creates a new product with the specified data.
     * @param productData The data of the product to create.
     * @returns A promise that resolves to the created product.
     */
    async createProduct(productData: ProductInsert): Promise<ProductBody> {
        return await this.repository.createProduct(productData);
    }
}
