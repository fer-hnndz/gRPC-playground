export interface PaymentsQuery {
    pageSize?: string;
    offset?: string;
    orderId?: string;
    paymentMethod?: string;
    status?: string;
    minAmount?: string;
    maxAmount?: string;
}
