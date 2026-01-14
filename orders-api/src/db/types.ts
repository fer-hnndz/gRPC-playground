import {
    cartItemsTable,
    orderItemsTable,
    ordersTable,
    paymentsTable,
    productsTable,
    shipmentsTable,
    userCartsTable
} from "./schema";

export type ProductBody = typeof productsTable.$inferSelect;
export type ProductInsert = typeof productsTable.$inferInsert;

export type OrderBody = typeof ordersTable.$inferSelect;
export type OrderInsert = typeof ordersTable.$inferInsert;

export type OrderItemBody = typeof orderItemsTable.$inferSelect;
export type OrderItemInsert = typeof orderItemsTable.$inferInsert;

export type PaymentBody = typeof paymentsTable.$inferSelect;
export type PaymentInsert = typeof paymentsTable.$inferInsert;

export type ShipmentBody = typeof shipmentsTable.$inferSelect;
export type ShipmentInsert = typeof shipmentsTable.$inferInsert;

export type CartItemBody = typeof cartItemsTable.$inferSelect;
export type CartItemInsert = typeof cartItemsTable.$inferInsert;

export type UserCartBody = typeof userCartsTable.$inferSelect;
export type UserCartInsert = typeof userCartsTable.$inferInsert;
