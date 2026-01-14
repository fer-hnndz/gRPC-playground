import { and, count, eq } from "drizzle-orm";

import db from "@/db/index";
import { userCartsTable } from "@/db/schema";
import { UserCartBody, UserCartInsert } from "@/db/types";
import AbstractUserCartsRepository, {
    UserCartFilters
} from "@/repos/abstract/user-carts-repository";

export default class UserCartsSQLiteRepository extends AbstractUserCartsRepository {
    static db: typeof db;
    static instance: UserCartsSQLiteRepository;

    constructor() {
        super();
        if (UserCartsSQLiteRepository.instance)
            return UserCartsSQLiteRepository.instance;

        UserCartsSQLiteRepository.db = db;
        UserCartsSQLiteRepository.instance = this;
    }

    private buildFiltersSQL(filters: UserCartFilters) {
        const conditions = [];

        if (filters.userId !== undefined) {
            conditions.push(eq(userCartsTable.user_id, filters.userId));
        }

        return conditions;
    }

    override async getAllPagedUserCarts(
        pageSize: number = 20,
        offset: number = 0,
        filters?: UserCartFilters
    ): Promise<Array<UserCartBody>> {
        const query = UserCartsSQLiteRepository.db
            .select()
            .from(userCartsTable)
            .limit(pageSize)
            .offset(offset);

        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) return await query.where(and(...conditions));
        else return await query;
    }

    override async getTotalUserCartsCount(): Promise<number> {
        return (await db.select({ count: count() }).from(userCartsTable))[0]
            .count;
    }

    override async getUserCartById(
        cartId: number
    ): Promise<UserCartBody | null> {
        const cart = await UserCartsSQLiteRepository.db
            .select()
            .from(userCartsTable)
            .where(eq(userCartsTable.id, cartId))
            .limit(1);

        return cart.length > 0 ? cart[0] : null;
    }

    override async getUserCartByUserId(
        userId: number
    ): Promise<UserCartBody | null> {
        const cart = await UserCartsSQLiteRepository.db
            .select()
            .from(userCartsTable)
            .where(eq(userCartsTable.user_id, userId))
            .limit(1);

        return cart.length > 0 ? cart[0] : null;
    }

    override async createUserCart(
        cartData: UserCartInsert
    ): Promise<UserCartBody> {
        return (
            await UserCartsSQLiteRepository.db
                .insert(userCartsTable)
                .values(cartData)
                .returning()
        )[0];
    }

    override async deleteUserCart(cartId: number): Promise<boolean> {
        const deleted = await UserCartsSQLiteRepository.db
            .delete(userCartsTable)
            .where(eq(userCartsTable.id, cartId))
            .returning();

        return deleted.length > 0;
    }

    override async deleteUserCartByUserId(userId: number): Promise<boolean> {
        const deleted = await UserCartsSQLiteRepository.db
            .delete(userCartsTable)
            .where(eq(userCartsTable.user_id, userId))
            .returning();

        return deleted.length > 0;
    }
}
