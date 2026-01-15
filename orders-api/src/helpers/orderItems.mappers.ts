import { OrderItemFilters } from "@/repos/abstract/orderItems-repository";
import { OrderItemsQuerySchema } from "@/schemas/orderItems.schema";

export function orderItemQuerySchemaToFilters(
    query: OrderItemsQuerySchema
): OrderItemFilters {
    return {
        orderId: query.orderId,
        productId: query.productId,
        minPrice: query.minPrice,
        maxPrice: query.maxPrice,
        minQuantity: query.minQuantity
    };
}
