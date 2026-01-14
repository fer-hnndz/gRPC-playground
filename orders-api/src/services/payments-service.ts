import { PaymentBody, PaymentInsert } from "@/db/types";
import AbstractPaymentsRepository, {
    PaymentFilters
} from "@/repos/abstract/payments-repository";

export default class PaymentsService {
    private repository: AbstractPaymentsRepository;

    constructor(_repository: AbstractPaymentsRepository) {
        this.repository = _repository;
    }

    /**
     * Returns all payments in a paged format.
     * @param pageSize The number of payments to return. Defaults to 20.
     * @param offset The number of payments to skip. Defaults to 0.
     * @param filters Optional filters to apply to the payment query.
     * @returns A promise that resolves to an array of payments.
     */
    async getAllPagedPayments(
        this: PaymentsService,
        pageSize?: number,
        offset?: number,
        filters?: PaymentFilters
    ): Promise<Array<PaymentBody>> {
        return await this.repository.getAllPagedPayments(
            pageSize,
            offset,
            filters
        );
    }

    /**
     * Returns the total count of payments.
     * @returns A promise that resolves to the total number of payments.
     */
    async getTotalPaymentsCount(): Promise<number> {
        return await this.repository.getTotalPaymentsCount();
    }

    /**
     * Returns a payment by its ID.
     * @param paymentId The ID of the payment to retrieve.
     * @returns A promise that results in the payment if found, otherwise null.
     */
    async getPaymentById(paymentId: number): Promise<PaymentBody | null> {
        return await this.repository.getPaymentById(paymentId);
    }

    /**
     * Returns all payments for a specific order.
     * @param orderId The ID of the order whose payments to retrieve.
     * @returns A promise that resolves to an array of payments.
     */
    async getPaymentsByOrderId(orderId: number): Promise<Array<PaymentBody>> {
        return await this.repository.getPaymentsByOrderId(orderId);
    }

    /**
     * Returns all payments by payment method.
     * @param paymentMethod The payment method to filter by.
     * @returns A promise that resolves to an array of payments.
     */
    async getPaymentsByMethod(
        paymentMethod: string
    ): Promise<Array<PaymentBody>> {
        return await this.repository.getPaymentsByMethod(paymentMethod);
    }

    /**
     * Returns all payments by status.
     * @param status The status to filter by.
     * @returns A promise that resolves to an array of payments.
     */
    async getPaymentsByStatus(status: string): Promise<Array<PaymentBody>> {
        return await this.repository.getPaymentsByStatus(status);
    }

    /**
     * Creates a new payment with the specified data.
     * @param paymentData The data of the payment to create.
     * @returns A promise that resolves to the created payment.
     */
    async createPayment(paymentData: PaymentInsert): Promise<PaymentBody> {
        return await this.repository.createPayment(paymentData);
    }

    /**
     * Updates an existing payment's status.
     * @param paymentId The ID of the payment to update.
     * @param status The new status of the payment.
     * @returns A promise that resolves to the updated payment.
     */
    async updatePaymentStatus(
        paymentId: number,
        status: string
    ): Promise<PaymentBody | null> {
        return await this.repository.updatePaymentStatus(paymentId, status);
    }

    /**
     * Deletes a payment by its ID.
     * @param paymentId The ID of the payment to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    async deletePayment(paymentId: number): Promise<boolean> {
        return await this.repository.deletePayment(paymentId);
    }
}
