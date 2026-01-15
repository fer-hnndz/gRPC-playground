import { and, count, eq, gte, like, lte, sql } from "drizzle-orm";

import db from "@/db/index";
import { productsTable } from "@/db/schema";
import { ProductBody, ProductInsert } from "@/db/types";
import AbstractProductsRepository, {
    ProductFilters
} from "@/repos/abstract/products-repository";

export default class ProductsSQLiteRepository extends AbstractProductsRepository {
    static db: typeof db;
    static instance: ProductsSQLiteRepository;

    constructor() {
        super();
        if (ProductsSQLiteRepository.instance)
            return ProductsSQLiteRepository.instance;

        ProductsSQLiteRepository.db = db;
        ProductsSQLiteRepository.instance = this;
    }

    private buildFiltersSQL(filters: ProductFilters) {
        const conditions = [];
        if (filters.minPrice !== undefined) {
            conditions.push(gte(productsTable.price, filters.minPrice));
        }
        if (filters.maxPrice !== undefined) {
            conditions.push(lte(productsTable.price, filters.maxPrice));
        }
        if (filters.name !== undefined) {
            conditions.push(like(productsTable.name, sql`%${filters.name}%`));
        }
        if (filters.inStock !== undefined) {
            if (filters.inStock) {
                conditions.push(gte(productsTable.stock, 1));
            } else {
                conditions.push(eq(productsTable.stock, 0));
            }
        }

        return conditions;
    }

    override async getAllPagedProducts(
        pageSize: number = 20,
        offset: number = 0,
        filters?: ProductFilters
    ): Promise<Array<ProductBody>> {
        const query = ProductsSQLiteRepository.db
            .select()
            .from(productsTable)
            .limit(pageSize)
            .offset(offset);

        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) return await query.where(and(...conditions));
        else return await query;
    }

    override async getTotalProductsCount(
        filters?: ProductFilters
    ): Promise<number> {
        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) {
            return (
                await db
                    .select({ count: count() })
                    .from(productsTable)
                    .where(and(...conditions))
            )[0].count;
        } else
            return (await db.select({ count: count() }).from(productsTable))[0]
                .count;
    }

    override async getProductById(
        productId: number
    ): Promise<ProductBody | null> {
        const product = await ProductsSQLiteRepository.db
            .select()
            .from(productsTable)
            .where(eq(productsTable.id, productId))
            .limit(1);

        return product.length > 0 ? product[0] : null;
    }

    override async createProduct(
        productData: ProductInsert
    ): Promise<ProductBody> {
        return (
            await ProductsSQLiteRepository.db
                .insert(productsTable)
                .values(productData)
                .returning()
        )[0];
    }
}
