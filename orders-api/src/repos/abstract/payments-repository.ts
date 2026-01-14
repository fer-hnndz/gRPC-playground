import { PaymentBody, PaymentInsert } from "@/db/types";

export type PaymentFilters = {
    orderId?: number;
    paymentMethod?: string;
    status?: string;
    minAmount?: number;
    maxAmount?: number;
};

export default abstract class AbstractPaymentsRepository {
    /**
     * Returns all payments in a paged format.
     * @param pageSize The number of payments to return. Defaults to 20.
     * @param offset The number of payments to skip. Defaults to 0.
     * @param filters Optional filters to apply to the payment query.
     * @returns A promise that resolves to an array of payments.
     */
    abstract getAllPagedPayments(
        pageSize?: number,
        offset?: number,
        filters?: PaymentFilters
    ): Promise<Array<PaymentBody>>;

    /**
     * Returns the total count of payments.
     * @returns A promise that resolves to the total number of payments.
     */
    abstract getTotalPaymentsCount(): Promise<number>;

    /**
     * Returns a payment by its ID.
     * @param paymentId The ID of the payment to retrieve.
     * @returns A promise that results in the payment if found, otherwise null.
     */
    abstract getPaymentById(paymentId: number): Promise<PaymentBody | null>;

    /**
     * Returns all payments for a specific order.
     * @param orderId The ID of the order whose payments to retrieve.
     * @returns A promise that resolves to an array of payments.
     */
    abstract getPaymentsByOrderId(orderId: number): Promise<Array<PaymentBody>>;

    /**
     * Returns all payments by payment method.
     * @param paymentMethod The payment method to filter by.
     * @returns A promise that resolves to an array of payments.
     */
    abstract getPaymentsByMethod(
        paymentMethod: string
    ): Promise<Array<PaymentBody>>;

    /**
     * Returns all payments by status.
     * @param status The status to filter by.
     * @returns A promise that resolves to an array of payments.
     */
    abstract getPaymentsByStatus(status: string): Promise<Array<PaymentBody>>;

    /**
     * Creates a new payment with the specified data.
     * @param paymentData The data of the payment to create.
     * @returns A promise that resolves to the created payment.
     */
    abstract createPayment(paymentData: PaymentInsert): Promise<PaymentBody>;

    /**
     * Updates an existing payment's status.
     * @param paymentId The ID of the payment to update.
     * @param status The new status of the payment.
     * @returns A promise that resolves to the updated payment.
     */
    abstract updatePaymentStatus(
        paymentId: number,
        status: string
    ): Promise<PaymentBody | null>;

    /**
     * Deletes a payment by its ID.
     * @param paymentId The ID of the payment to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    abstract deletePayment(paymentId: number): Promise<boolean>;
}
