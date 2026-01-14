import { and, count, eq, isNotNull, isNull } from "drizzle-orm";

import db from "@/db/index";
import { shipmentsTable } from "@/db/schema";
import { ShipmentBody, ShipmentInsert } from "@/db/types";
import AbstractShipmentsRepository, {
    ShipmentFilters
} from "@/repos/abstract/shipments-repository";

export default class ShipmentsSQLiteRepository extends AbstractShipmentsRepository {
    static db: typeof db;
    static instance: ShipmentsSQLiteRepository;

    constructor() {
        super();
        if (ShipmentsSQLiteRepository.instance)
            return ShipmentsSQLiteRepository.instance;

        ShipmentsSQLiteRepository.db = db;
        ShipmentsSQLiteRepository.instance = this;
    }

    private buildFiltersSQL(filters: ShipmentFilters) {
        const conditions = [];

        if (filters.orderId !== undefined) {
            conditions.push(eq(shipmentsTable.order_id, filters.orderId));
        }
        if (filters.status !== undefined) {
            conditions.push(eq(shipmentsTable.status, filters.status));
        }
        if (filters.hasShipped !== undefined) {
            if (filters.hasShipped) {
                conditions.push(isNotNull(shipmentsTable.shipped_at));
            } else {
                conditions.push(isNull(shipmentsTable.shipped_at));
            }
        }

        return conditions;
    }

    override async getAllPagedShipments(
        pageSize: number = 20,
        offset: number = 0,
        filters?: ShipmentFilters
    ): Promise<Array<ShipmentBody>> {
        const query = ShipmentsSQLiteRepository.db
            .select()
            .from(shipmentsTable)
            .limit(pageSize)
            .offset(offset);

        const conditions = this.buildFiltersSQL(filters || {});

        if (conditions.length > 0) return await query.where(and(...conditions));
        else return await query;
    }

    override async getTotalShipmentsCount(): Promise<number> {
        return (await db.select({ count: count() }).from(shipmentsTable))[0]
            .count;
    }

    override async getShipmentById(
        shipmentId: number
    ): Promise<ShipmentBody | null> {
        const shipment = await ShipmentsSQLiteRepository.db
            .select()
            .from(shipmentsTable)
            .where(eq(shipmentsTable.id, shipmentId))
            .limit(1);

        return shipment.length > 0 ? shipment[0] : null;
    }

    override async getShipmentsByOrderId(
        orderId: number
    ): Promise<Array<ShipmentBody>> {
        return await ShipmentsSQLiteRepository.db
            .select()
            .from(shipmentsTable)
            .where(eq(shipmentsTable.order_id, orderId));
    }

    override async getShipmentsByStatus(
        status: string
    ): Promise<Array<ShipmentBody>> {
        return await ShipmentsSQLiteRepository.db
            .select()
            .from(shipmentsTable)
            .where(eq(shipmentsTable.status, status));
    }

    override async createShipment(
        shipmentData: ShipmentInsert
    ): Promise<ShipmentBody> {
        return (
            await ShipmentsSQLiteRepository.db
                .insert(shipmentsTable)
                .values(shipmentData)
                .returning()
        )[0];
    }

    override async updateShipmentStatus(
        shipmentId: number,
        status: string
    ): Promise<ShipmentBody | null> {
        const updated = await ShipmentsSQLiteRepository.db
            .update(shipmentsTable)
            .set({ status })
            .where(eq(shipmentsTable.id, shipmentId))
            .returning();

        return updated.length > 0 ? updated[0] : null;
    }

    override async updateShipmentShippedAt(
        shipmentId: number,
        shippedAt: string
    ): Promise<ShipmentBody | null> {
        const updated = await ShipmentsSQLiteRepository.db
            .update(shipmentsTable)
            .set({ shipped_at: shippedAt })
            .where(eq(shipmentsTable.id, shipmentId))
            .returning();

        return updated.length > 0 ? updated[0] : null;
    }

    override async updateShipmentAddress(
        shipmentId: number,
        address: string
    ): Promise<ShipmentBody | null> {
        const updated = await ShipmentsSQLiteRepository.db
            .update(shipmentsTable)
            .set({ address })
            .where(eq(shipmentsTable.id, shipmentId))
            .returning();

        return updated.length > 0 ? updated[0] : null;
    }

    override async deleteShipment(shipmentId: number): Promise<boolean> {
        const deleted = await ShipmentsSQLiteRepository.db
            .delete(shipmentsTable)
            .where(eq(shipmentsTable.id, shipmentId))
            .returning();

        return deleted.length > 0;
    }
}
