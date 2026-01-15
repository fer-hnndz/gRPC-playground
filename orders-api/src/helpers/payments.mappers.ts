import { PaymentFilters } from "@/repos/abstract/payments-repository";
import { PaymentsQuerySchema } from "@/schemas/payments.schema";

export function paymentQuerySchemaToFilters(
    query: PaymentsQuerySchema
): PaymentFilters {
    return {
        orderId: query.orderId,
        paymentMethod: query.paymentMethod,
        status: query.status,
        minAmount: query.minAmount,
        maxAmount: query.maxAmount
    };
}
