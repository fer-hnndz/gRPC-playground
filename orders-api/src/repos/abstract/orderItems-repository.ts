import { OrderItemBody, OrderItemInsert } from "@/db/types";

export type OrderItemFilters = {
    orderId?: number;
    productId?: number;
    minPrice?: number;
    maxPrice?: number;
    minQuantity?: number;
};

export default abstract class AbstractOrderItemsRepository {
    /**
     * Returns all order items in a paged format.
     * @param pageSize The number of order items to return. Defaults to 20.
     * @param offset The number of order items to skip. Defaults to 0.
     * @param filters Optional filters to apply to the order item query.
     * @returns A promise that resolves to an array of order items.
     */
    abstract getAllPagedOrderItems(
        pageSize?: number,
        offset?: number,
        filters?: OrderItemFilters
    ): Promise<Array<OrderItemBody>>;

    /**
     * Returns the total count of order items.
     * @returns A promise that resolves to the total number of order items.
     */
    abstract getTotalOrderItemsCount(): Promise<number>;

    /**
     * Returns an order item by its ID.
     * @param orderItemId The ID of the order item to retrieve.
     * @returns A promise that results in the order item if found, otherwise null.
     */
    abstract getOrderItemById(
        orderItemId: number
    ): Promise<OrderItemBody | null>;

    /**
     * Returns all order items for a specific order.
     * @param orderId The ID of the order whose items to retrieve.
     * @returns A promise that resolves to an array of order items.
     */
    abstract getOrderItemsByOrderId(
        orderId: number
    ): Promise<Array<OrderItemBody>>;

    /**
     * Returns all order items for a specific product.
     * @param productId The ID of the product whose order items to retrieve.
     * @returns A promise that resolves to an array of order items.
     */
    abstract getOrderItemsByProductId(
        productId: number
    ): Promise<Array<OrderItemBody>>;

    /**
     * Creates a new order item with the specified data.
     * @param orderItemData The data of the order item to create.
     * @returns A promise that resolves to the created order item.
     */
    abstract createOrderItem(
        orderItemData: OrderItemInsert
    ): Promise<OrderItemBody>;

    /**
     * Updates an existing order item's quantity.
     * @param orderItemId The ID of the order item to update.
     * @param quantity The new quantity of the order item.
     * @returns A promise that resolves to the updated order item.
     */
    abstract updateOrderItemQuantity(
        orderItemId: number,
        quantity: number
    ): Promise<OrderItemBody | null>;

    /**
     * Deletes an order item by its ID.
     * @param orderItemId The ID of the order item to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    abstract deleteOrderItem(orderItemId: number): Promise<boolean>;
}
