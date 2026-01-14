import { and, count, eq, gte, lte } from "drizzle-orm";

import db from "@/db/index";
import { paymentsTable } from "@/db/schema";
import { PaymentBody, PaymentInsert } from "@/db/types";
import AbstractPaymentsRepository, {
    PaymentFilters
} from "@/repos/abstract/payments-repository";

export default class PaymentsSQLiteRepository extends AbstractPaymentsRepository {
    static db: typeof db;
    static instance: PaymentsSQLiteRepository;

    constructor() {
        super();
        if (PaymentsSQLiteRepository.instance)
            return PaymentsSQLiteRepository.instance;

        PaymentsSQLiteRepository.db = db;
        PaymentsSQLiteRepository.instance = this;
    }

    private buildFiltersSQL(filters: PaymentFilters) {
        const conditions = [];

        if (filters.orderId !== undefined) {
            conditions.push(eq(paymentsTable.order_id, filters.orderId));
        }
        if (filters.paymentMethod !== undefined) {
            conditions.push(
                eq(paymentsTable.payment_method, filters.paymentMethod)
            );
        }
        if (filters.status !== undefined) {
            conditions.push(eq(paymentsTable.status, filters.status));
        }
        if (filters.minAmount !== undefined) {
            conditions.push(gte(paymentsTable.amount, filters.minAmount));
        }
        if (filters.maxAmount !== undefined) {
            conditions.push(lte(paymentsTable.amount, filters.maxAmount));
        }

        return conditions;
    }

    override async getAllPagedPayments(
        pageSize: number = 20,
        offset: number = 0,
        filters?: PaymentFilters
    ): Promise<Array<PaymentBody>> {
        const query = PaymentsSQLiteRepository.db
            .select()
            .from(paymentsTable)
            .limit(pageSize)
            .offset(offset);

        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) return await query.where(and(...conditions));
        else return await query;
    }

    override async getTotalPaymentsCount(): Promise<number> {
        return (await db.select({ count: count() }).from(paymentsTable))[0]
            .count;
    }

    override async getPaymentById(
        paymentId: number
    ): Promise<PaymentBody | null> {
        const payment = await PaymentsSQLiteRepository.db
            .select()
            .from(paymentsTable)
            .where(eq(paymentsTable.id, paymentId))
            .limit(1);

        return payment.length > 0 ? payment[0] : null;
    }

    override async getPaymentsByOrderId(
        orderId: number
    ): Promise<Array<PaymentBody>> {
        return await PaymentsSQLiteRepository.db
            .select()
            .from(paymentsTable)
            .where(eq(paymentsTable.order_id, orderId));
    }

    override async getPaymentsByMethod(
        paymentMethod: string
    ): Promise<Array<PaymentBody>> {
        return await PaymentsSQLiteRepository.db
            .select()
            .from(paymentsTable)
            .where(eq(paymentsTable.payment_method, paymentMethod));
    }

    override async getPaymentsByStatus(
        status: string
    ): Promise<Array<PaymentBody>> {
        return await PaymentsSQLiteRepository.db
            .select()
            .from(paymentsTable)
            .where(eq(paymentsTable.status, status));
    }

    override async createPayment(
        paymentData: PaymentInsert
    ): Promise<PaymentBody> {
        return (
            await PaymentsSQLiteRepository.db
                .insert(paymentsTable)
                .values(paymentData)
                .returning()
        )[0];
    }

    override async updatePaymentStatus(
        paymentId: number,
        status: string
    ): Promise<PaymentBody | null> {
        const updated = await PaymentsSQLiteRepository.db
            .update(paymentsTable)
            .set({ status })
            .where(eq(paymentsTable.id, paymentId))
            .returning();

        return updated.length > 0 ? updated[0] : null;
    }

    override async deletePayment(paymentId: number): Promise<boolean> {
        const deleted = await PaymentsSQLiteRepository.db
            .delete(paymentsTable)
            .where(eq(paymentsTable.id, paymentId))
            .returning();

        return deleted.length > 0;
    }
}
