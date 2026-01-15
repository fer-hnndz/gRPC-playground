export interface OrdersQuery {
    pageSize?: string;
    offset?: string;
    userId?: string;
    status?: string;
    minAmount?: string;
    maxAmount?: string;
}
