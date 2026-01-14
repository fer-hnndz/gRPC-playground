import { OrderBody, OrderInsert } from "@/db/types";

export type OrderFilters = {
    userId?: number;
    status?: string;
    minAmount?: number;
    maxAmount?: number;
};

export default abstract class AbstractOrdersRepository {
    /**
     * Returns all orders in a paged format.
     * @param pageSize The number of orders to return. Defaults to 20.
     * @param offset The number of orders to skip. Defaults to 0.
     * @param filters Optional filters to apply to the order query.
     * @returns A promise that resolves to an array of orders.
     */
    abstract getAllPagedOrders(
        pageSize?: number,
        offset?: number,
        filters?: OrderFilters
    ): Promise<Array<OrderBody>>;

    /**
     * Returns the total count of orders.
     * @returns A promise that resolves to the total number of orders.
     */
    abstract getTotalOrdersCount(): Promise<number>;

    /**
     * Returns an order by its ID.
     * @param orderId The ID of the order to retrieve.
     * @returns A promise that results in the order if found, otherwise null.
     */
    abstract getOrderById(orderId: number): Promise<OrderBody | null>;

    /**
     * Returns all orders for a specific user.
     * @param userId The ID of the user whose orders to retrieve.
     * @returns A promise that resolves to an array of orders.
     */
    abstract getOrdersByUserId(userId: number): Promise<Array<OrderBody>>;

    /**
     * Creates a new order with the specified data.
     * @param orderData The data of the order to create.
     * @returns A promise that resolves to the created order.
     */
    abstract createOrder(orderData: OrderInsert): Promise<OrderBody>;

    /**
     * Updates an existing order's status.
     * @param orderId The ID of the order to update.
     * @param status The new status of the order.
     * @returns A promise that resolves to the updated order.
     */
    abstract updateOrderStatus(
        orderId: number,
        status: string
    ): Promise<OrderBody | null>;
}
