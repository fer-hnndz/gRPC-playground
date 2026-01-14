import { float } from "drizzle-orm/mysql-core";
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
