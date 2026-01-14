import {
    orderItemsTable,
    ordersTable,
    paymentsTable,
    productsTable
} from "./schema";

export type ProductBody = typeof productsTable.$inferSelect;
export type ProductInsert = typeof productsTable.$inferInsert;

export type OrderBody = typeof ordersTable.$inferSelect;
export type OrderInsert = typeof ordersTable.$inferInsert;

export type OrderItemBody = typeof orderItemsTable.$inferSelect;
export type OrderItemInsert = typeof orderItemsTable.$inferInsert;

export type PaymentBody = typeof paymentsTable.$inferSelect;
export type PaymentInsert = typeof paymentsTable.$inferInsert;
