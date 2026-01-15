import { relations } from "drizzle-orm";
import { int, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const productsTable = sqliteTable("products", {
    id: int().primaryKey({ autoIncrement: true }).notNull(),
    name: text().notNull(),
    description: text().notNull(),
    price: real().notNull(),
    stock: int().notNull()
});

export const ordersTable = sqliteTable("orders", {
    id: int().primaryKey({ autoIncrement: true }).notNull(),
    user_id: int().notNull(),
    total_amount: real().notNull(),
    status: text().notNull()
});

export const orderItemsTable = sqliteTable("order_items", {
    id: int().primaryKey({ autoIncrement: true }).notNull(),
    order_id: int().notNull(),
    product_id: int().notNull(),
    quantity: int().notNull(),
    price: real().notNull()
});

export const paymentsTable = sqliteTable("payments", {
    id: int().primaryKey({ autoIncrement: true }).notNull(),
    order_id: int().notNull(),
    amount: real().notNull(),
    payment_method: text().notNull(),
    status: text().notNull()
});

export const shipmentsTable = sqliteTable("shipments", {
    id: int().primaryKey({ autoIncrement: true }).notNull(),
    order_id: int().notNull(),
    address: text().notNull(),
    shipped_at: text(),
    status: text().notNull()
});

export const cartItemsTable = sqliteTable("cart_items", {
    id: int().primaryKey({ autoIncrement: true }).notNull(),
    user_id: int().notNull(),
    product_id: int().notNull(),
    quantity: int().notNull()
});

export const orderRelations = relations(ordersTable, ({ many, one }) => ({
    items: many(orderItemsTable),
    payment: one(paymentsTable, {
        fields: [ordersTable.id],
        references: [paymentsTable.order_id]
    }),
    shipment: one(shipmentsTable, {
        fields: [ordersTable.id],
        references: [shipmentsTable.order_id]
    })
}));

export const orderItemRelations = relations(orderItemsTable, ({ one }) => ({
    order: one(ordersTable, {
        fields: [orderItemsTable.order_id],
        references: [ordersTable.id]
    }),
    product: one(productsTable, {
        fields: [orderItemsTable.product_id],
        references: [productsTable.id]
    })
}));

export const paymentRelations = relations(paymentsTable, ({ one }) => ({
    order: one(ordersTable, {
        fields: [paymentsTable.order_id],
        references: [ordersTable.id]
    })
}));

export const shipmentRelations = relations(shipmentsTable, ({ one }) => ({
    order: one(ordersTable, {
        fields: [shipmentsTable.order_id],
        references: [ordersTable.id]
    })
}));
