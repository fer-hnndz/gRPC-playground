import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql";

if (!process.env.DATABASE_URL)
    console.warn("DATABASE_URL is not defined in environment variables.");

const db = drizzle({
    connection: { url: process.env.DATABASE_URL || "sqlite:///" }
});
export default db;
