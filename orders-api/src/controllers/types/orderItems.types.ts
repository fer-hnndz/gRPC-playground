export interface OrderItemsQuery {
    pageSize?: string;
    offset?: string;
    orderId?: string;
    productId?: string;
    minPrice?: string;
    maxPrice?: string;
    minQuantity?: string;
}
