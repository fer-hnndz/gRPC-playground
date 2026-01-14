import { OrderBody, OrderInsert } from "@/db/types";
import AbstractOrdersRepository, {
    OrderFilters
} from "@/repos/abstract/orders-repository";

export default class OrdersService {
    private repository: AbstractOrdersRepository;

    constructor(_repository: AbstractOrdersRepository) {
        this.repository = _repository;
    }

    /**
     * Returns all orders in a paged format.
     * @param pageSize The number of orders to return. Defaults to 20.
     * @param offset The number of orders to skip. Defaults to 0.
     * @param filters Optional filters to apply to the order query.
     * @returns A promise that resolves to an array of orders.
     */
    async getAllPagedOrders(
        this: OrdersService,
        pageSize?: number,
        offset?: number,
        filters?: OrderFilters
    ): Promise<Array<OrderBody>> {
        return await this.repository.getAllPagedOrders(
            pageSize,
            offset,
            filters
        );
    }

    /**
     * Returns the total count of orders.
     * @returns A promise that resolves to the total number of orders.
     */
    async getTotalOrdersCount(): Promise<number> {
        return await this.repository.getTotalOrdersCount();
    }

    /**
     * Returns an order by its ID.
     * @param orderId The ID of the order to retrieve.
     * @returns A promise that results in the order if found, otherwise null.
     */
    async getOrderById(orderId: number): Promise<OrderBody | null> {
        return await this.repository.getOrderById(orderId);
    }

    /**
     * Returns all orders for a specific user.
     * @param userId The ID of the user whose orders to retrieve.
     * @returns A promise that resolves to an array of orders.
     */
    async getOrdersByUserId(userId: number): Promise<Array<OrderBody>> {
        return await this.repository.getOrdersByUserId(userId);
    }

    /**
     * Creates a new order with the specified data.
     * @param orderData The data of the order to create.
     * @returns A promise that resolves to the created order.
     */
    async createOrder(orderData: OrderInsert): Promise<OrderBody> {
        return await this.repository.createOrder(orderData);
    }

    /**
     * Updates an existing order's status.
     * @param orderId The ID of the order to update.
     * @param status The new status of the order.
     * @returns A promise that resolves to the updated order.
     */
    async updateOrderStatus(
        orderId: number,
        status: string
    ): Promise<OrderBody | null> {
        return await this.repository.updateOrderStatus(orderId, status);
    }
}
