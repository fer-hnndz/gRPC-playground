import { OrderFilters } from "@/repos/abstract/orders-repository";
import { OrdersQuerySchema } from "@/schemas/orders.schema";

export function orderQuerySchemaToFilters(
    query: OrdersQuerySchema
): OrderFilters {
    return {
        userId: query.userId,
        status: query.status,
        minAmount: query.minAmount,
        maxAmount: query.maxAmount
    };
}
