import { OrderItemBody, OrderItemInsert } from "@/db/types";
import AbstractOrderItemsRepository, {
    OrderItemFilters
} from "@/repos/abstract/order-items-repository";

export default class OrderItemsService {
    private repository: AbstractOrderItemsRepository;

    constructor(_repository: AbstractOrderItemsRepository) {
        this.repository = _repository;
    }

    /**
     * Returns all order items in a paged format.
     * @param pageSize The number of order items to return. Defaults to 20.
     * @param offset The number of order items to skip. Defaults to 0.
     * @param filters Optional filters to apply to the order item query.
     * @returns A promise that resolves to an array of order items.
     */
    async getAllPagedOrderItems(
        this: OrderItemsService,
        pageSize?: number,
        offset?: number,
        filters?: OrderItemFilters
    ): Promise<Array<OrderItemBody>> {
        return await this.repository.getAllPagedOrderItems(
            pageSize,
            offset,
            filters
        );
    }

    /**
     * Returns the total count of order items.
     * @returns A promise that resolves to the total number of order items.
     */
    async getTotalOrderItemsCount(): Promise<number> {
        return await this.repository.getTotalOrderItemsCount();
    }

    /**
     * Returns an order item by its ID.
     * @param orderItemId The ID of the order item to retrieve.
     * @returns A promise that results in the order item if found, otherwise null.
     */
    async getOrderItemById(orderItemId: number): Promise<OrderItemBody | null> {
        return await this.repository.getOrderItemById(orderItemId);
    }

    /**
     * Returns all order items for a specific order.
     * @param orderId The ID of the order whose items to retrieve.
     * @returns A promise that resolves to an array of order items.
     */
    async getOrderItemsByOrderId(
        orderId: number
    ): Promise<Array<OrderItemBody>> {
        return await this.repository.getOrderItemsByOrderId(orderId);
    }

    /**
     * Returns all order items for a specific product.
     * @param productId The ID of the product whose order items to retrieve.
     * @returns A promise that resolves to an array of order items.
     */
    async getOrderItemsByProductId(
        productId: number
    ): Promise<Array<OrderItemBody>> {
        return await this.repository.getOrderItemsByProductId(productId);
    }

    /**
     * Creates a new order item with the specified data.
     * @param orderItemData The data of the order item to create.
     * @returns A promise that resolves to the created order item.
     */
    async createOrderItem(
        orderItemData: OrderItemInsert
    ): Promise<OrderItemBody> {
        return await this.repository.createOrderItem(orderItemData);
    }

    /**
     * Updates an existing order item's quantity.
     * @param orderItemId The ID of the order item to update.
     * @param quantity The new quantity of the order item.
     * @returns A promise that resolves to the updated order item.
     */
    async updateOrderItemQuantity(
        orderItemId: number,
        quantity: number
    ): Promise<OrderItemBody | null> {
        return await this.repository.updateOrderItemQuantity(
            orderItemId,
            quantity
        );
    }

    /**
     * Deletes an order item by its ID.
     * @param orderItemId The ID of the order item to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    async deleteOrderItem(orderItemId: number): Promise<boolean> {
        return await this.repository.deleteOrderItem(orderItemId);
    }
}
