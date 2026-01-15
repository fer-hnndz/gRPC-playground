import { CartItemFilters } from "@/repos/abstract/cart-items-repository";
import { CartItemsQuerySchema } from "@/schemas/cartItems.schema";

export function cartItemQuerySchemaToFilters(
    query: CartItemsQuerySchema
): CartItemFilters {
    return {
        userId: query.userId,
        productId: query.productId,
        minQuantity: query.minQuantity
    };
}
