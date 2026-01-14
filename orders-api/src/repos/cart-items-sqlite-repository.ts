import { and, count, eq, gte } from "drizzle-orm";

import db from "@/db/index";
import { cartItemsTable } from "@/db/schema";
import { CartItemBody, CartItemInsert } from "@/db/types";
import AbstractCartItemsRepository, {
    CartItemFilters
} from "@/repos/abstract/cart-items-repository";

export default class CartItemsSQLiteRepository extends AbstractCartItemsRepository {
    static db: typeof db;
    static instance: CartItemsSQLiteRepository;

    constructor() {
        super();
        if (CartItemsSQLiteRepository.instance)
            return CartItemsSQLiteRepository.instance;

        CartItemsSQLiteRepository.db = db;
        CartItemsSQLiteRepository.instance = this;
    }

    private buildFiltersSQL(filters: CartItemFilters) {
        const conditions = [];

        if (filters.userId !== undefined) {
            conditions.push(eq(cartItemsTable.user_id, filters.userId));
        }
        if (filters.productId !== undefined) {
            conditions.push(eq(cartItemsTable.product_id, filters.productId));
        }
        if (filters.minQuantity !== undefined) {
            conditions.push(gte(cartItemsTable.quantity, filters.minQuantity));
        }

        return conditions;
    }

    override async getAllPagedCartItems(
        pageSize: number = 20,
        offset: number = 0,
        filters?: CartItemFilters
    ): Promise<Array<CartItemBody>> {
        const query = CartItemsSQLiteRepository.db
            .select()
            .from(cartItemsTable)
            .limit(pageSize)
            .offset(offset);

        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) return await query.where(and(...conditions));
        else return await query;
    }

    override async getTotalCartItemsCount(): Promise<number> {
        return (await db.select({ count: count() }).from(cartItemsTable))[0]
            .count;
    }

    override async getCartItemById(
        cartItemId: number
    ): Promise<CartItemBody | null> {
        const cartItem = await CartItemsSQLiteRepository.db
            .select()
            .from(cartItemsTable)
            .where(eq(cartItemsTable.id, cartItemId))
            .limit(1);

        return cartItem.length > 0 ? cartItem[0] : null;
    }

    override async getCartItemsByUserId(
        userId: number
    ): Promise<Array<CartItemBody>> {
        return await CartItemsSQLiteRepository.db
            .select()
            .from(cartItemsTable)
            .where(eq(cartItemsTable.user_id, userId));
    }

    override async getCartItemsByProductId(
        productId: number
    ): Promise<Array<CartItemBody>> {
        return await CartItemsSQLiteRepository.db
            .select()
            .from(cartItemsTable)
            .where(eq(cartItemsTable.product_id, productId));
    }

    override async getCartItemByUserAndProduct(
        userId: number,
        productId: number
    ): Promise<CartItemBody | null> {
        const cartItem = await CartItemsSQLiteRepository.db
            .select()
            .from(cartItemsTable)
            .where(
                and(
                    eq(cartItemsTable.user_id, userId),
                    eq(cartItemsTable.product_id, productId)
                )
            )
            .limit(1);

        return cartItem.length > 0 ? cartItem[0] : null;
    }

    override async createCartItem(
        cartItemData: CartItemInsert
    ): Promise<CartItemBody> {
        return (
            await CartItemsSQLiteRepository.db
                .insert(cartItemsTable)
                .values(cartItemData)
                .returning()
        )[0];
    }

    override async updateCartItemQuantity(
        cartItemId: number,
        quantity: number
    ): Promise<CartItemBody | null> {
        const updated = await CartItemsSQLiteRepository.db
            .update(cartItemsTable)
            .set({ quantity })
            .where(eq(cartItemsTable.id, cartItemId))
            .returning();

        return updated.length > 0 ? updated[0] : null;
    }

    override async deleteCartItem(cartItemId: number): Promise<boolean> {
        const deleted = await CartItemsSQLiteRepository.db
            .delete(cartItemsTable)
            .where(eq(cartItemsTable.id, cartItemId))
            .returning();

        return deleted.length > 0;
    }

    override async deleteCartItemsByUserId(userId: number): Promise<number> {
        const deleted = await CartItemsSQLiteRepository.db
            .delete(cartItemsTable)
            .where(eq(cartItemsTable.user_id, userId))
            .returning();

        return deleted.length;
    }
}
