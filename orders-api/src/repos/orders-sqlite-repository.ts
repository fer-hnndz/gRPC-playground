import { and, count, eq, gte, lte } from "drizzle-orm";

import db from "@/db/index";
import { ordersTable } from "@/db/schema";
import { OrderBody, OrderInsert } from "@/db/types";
import AbstractOrdersRepository, {
    OrderFilters
} from "@/repos/abstract/orders-repository";

export default class OrdersSQLiteRepository extends AbstractOrdersRepository {
    static db: typeof db;
    static instance: OrdersSQLiteRepository;

    constructor() {
        super();
        if (OrdersSQLiteRepository.instance)
            return OrdersSQLiteRepository.instance;

        OrdersSQLiteRepository.db = db;
        OrdersSQLiteRepository.instance = this;
    }

    private buildFiltersSQL(filters: OrderFilters) {
        const conditions = [];

        if (filters.userId !== undefined) {
            conditions.push(eq(ordersTable.user_id, filters.userId));
        }
        if (filters.status !== undefined) {
            conditions.push(eq(ordersTable.status, filters.status));
        }
        if (filters.minAmount !== undefined) {
            conditions.push(gte(ordersTable.total_amount, filters.minAmount));
        }
        if (filters.maxAmount !== undefined) {
            conditions.push(lte(ordersTable.total_amount, filters.maxAmount));
        }

        return conditions;
    }

    override async getAllPagedOrders(
        pageSize: number = 20,
        offset: number = 0,
        filters?: OrderFilters
    ): Promise<Array<OrderBody>> {
        const query = OrdersSQLiteRepository.db
            .select()
            .from(ordersTable)
            .limit(pageSize)
            .offset(offset);

        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) return await query.where(and(...conditions));
        else return await query;
    }

    override async getTotalOrdersCount(): Promise<number> {
        return (await db.select({ count: count() }).from(ordersTable))[0].count;
    }

    override async getOrderById(orderId: number): Promise<OrderBody | null> {
        const order = await OrdersSQLiteRepository.db
            .select()
            .from(ordersTable)
            .where(eq(ordersTable.id, orderId))
            .limit(1);

        return order.length > 0 ? order[0] : null;
    }

    override async getOrdersByUserId(
        userId: number
    ): Promise<Array<OrderBody>> {
        return await OrdersSQLiteRepository.db
            .select()
            .from(ordersTable)
            .where(eq(ordersTable.user_id, userId));
    }

    override async createOrder(orderData: OrderInsert): Promise<OrderBody> {
        return (
            await OrdersSQLiteRepository.db
                .insert(ordersTable)
                .values(orderData)
                .returning()
        )[0];
    }

    override async updateOrderStatus(
        orderId: number,
        status: string
    ): Promise<OrderBody | null> {
        const updated = await OrdersSQLiteRepository.db
            .update(ordersTable)
            .set({ status })
            .where(eq(ordersTable.id, orderId))
            .returning();

        return updated.length > 0 ? updated[0] : null;
    }
}
