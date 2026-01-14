import { and, count, eq, gte, lte } from "drizzle-orm";

import db from "@/db/index";
import { orderItemsTable } from "@/db/schema";
import { OrderItemBody, OrderItemInsert } from "@/db/types";
import AbstractOrderItemsRepository, {
    OrderItemFilters
} from "@/repos/abstract/order-items-repository";

export default class OrderItemsSQLiteRepository extends AbstractOrderItemsRepository {
    static db: typeof db;
    static instance: OrderItemsSQLiteRepository;

    constructor() {
        super();
        if (OrderItemsSQLiteRepository.instance)
            return OrderItemsSQLiteRepository.instance;

        OrderItemsSQLiteRepository.db = db;
        OrderItemsSQLiteRepository.instance = this;
    }

    private buildFiltersSQL(filters: OrderItemFilters) {
        const conditions = [];

        if (filters.orderId !== undefined) {
            conditions.push(eq(orderItemsTable.order_id, filters.orderId));
        }
        if (filters.productId !== undefined) {
            conditions.push(eq(orderItemsTable.product_id, filters.productId));
        }
        if (filters.minPrice !== undefined) {
            conditions.push(gte(orderItemsTable.price, filters.minPrice));
        }
        if (filters.maxPrice !== undefined) {
            conditions.push(lte(orderItemsTable.price, filters.maxPrice));
        }
        if (filters.minQuantity !== undefined) {
            conditions.push(gte(orderItemsTable.quantity, filters.minQuantity));
        }

        return conditions;
    }

    override async getAllPagedOrderItems(
        pageSize: number = 20,
        offset: number = 0,
        filters?: OrderItemFilters
    ): Promise<Array<OrderItemBody>> {
        const query = OrderItemsSQLiteRepository.db
            .select()
            .from(orderItemsTable)
            .limit(pageSize)
            .offset(offset);

        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) return await query.where(and(...conditions));
        else return await query;
    }

    override async getTotalOrderItemsCount(): Promise<number> {
        return (await db.select({ count: count() }).from(orderItemsTable))[0]
            .count;
    }

    override async getOrderItemById(
        orderItemId: number
    ): Promise<OrderItemBody | null> {
        const orderItem = await OrderItemsSQLiteRepository.db
            .select()
            .from(orderItemsTable)
            .where(eq(orderItemsTable.id, orderItemId))
            .limit(1);

        return orderItem.length > 0 ? orderItem[0] : null;
    }

    override async getOrderItemsByOrderId(
        orderId: number
    ): Promise<Array<OrderItemBody>> {
        return await OrderItemsSQLiteRepository.db
            .select()
            .from(orderItemsTable)
            .where(eq(orderItemsTable.order_id, orderId));
    }

    override async getOrderItemsByProductId(
        productId: number
    ): Promise<Array<OrderItemBody>> {
        return await OrderItemsSQLiteRepository.db
            .select()
            .from(orderItemsTable)
            .where(eq(orderItemsTable.product_id, productId));
    }

    override async createOrderItem(
        orderItemData: OrderItemInsert
    ): Promise<OrderItemBody> {
        return (
            await OrderItemsSQLiteRepository.db
                .insert(orderItemsTable)
                .values(orderItemData)
                .returning()
        )[0];
    }

    override async updateOrderItemQuantity(
        orderItemId: number,
        quantity: number
    ): Promise<OrderItemBody | null> {
        const updated = await OrderItemsSQLiteRepository.db
            .update(orderItemsTable)
            .set({ quantity })
            .where(eq(orderItemsTable.id, orderItemId))
            .returning();

        return updated.length > 0 ? updated[0] : null;
    }

    override async deleteOrderItem(orderItemId: number): Promise<boolean> {
        const deleted = await OrderItemsSQLiteRepository.db
            .delete(orderItemsTable)
            .where(eq(orderItemsTable.id, orderItemId))
            .returning();

        return deleted.length > 0;
    }
}
