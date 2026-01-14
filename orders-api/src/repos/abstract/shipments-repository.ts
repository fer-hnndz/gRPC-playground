import { ShipmentBody, ShipmentInsert } from "@/db/types";

export type ShipmentFilters = {
    orderId?: number;
    status?: string;
    hasShipped?: boolean;
};

export default abstract class AbstractShipmentsRepository {
    /**
     * Returns all shipments in a paged format.
     * @param pageSize The number of shipments to return. Defaults to 20.
     * @param offset The number of shipments to skip. Defaults to 0.
     * @param filters Optional filters to apply to the shipment query.
     * @returns A promise that resolves to an array of shipments.
     */
    abstract getAllPagedShipments(
        pageSize?: number,
        offset?: number,
        filters?: ShipmentFilters
    ): Promise<Array<ShipmentBody>>;

    /**
     * Returns the total count of shipments.
     * @returns A promise that resolves to the total number of shipments.
     */
    abstract getTotalShipmentsCount(): Promise<number>;

    /**
     * Returns a shipment by its ID.
     * @param shipmentId The ID of the shipment to retrieve.
     * @returns A promise that results in the shipment if found, otherwise null.
     */
    abstract getShipmentById(shipmentId: number): Promise<ShipmentBody | null>;

    /**
     * Returns all shipments for a specific order.
     * @param orderId The ID of the order whose shipments to retrieve.
     * @returns A promise that resolves to an array of shipments.
     */
    abstract getShipmentsByOrderId(
        orderId: number
    ): Promise<Array<ShipmentBody>>;

    /**
     * Returns all shipments by status.
     * @param status The status to filter by.
     * @returns A promise that resolves to an array of shipments.
     */
    abstract getShipmentsByStatus(status: string): Promise<Array<ShipmentBody>>;

    /**
     * Creates a new shipment with the specified data.
     * @param shipmentData The data of the shipment to create.
     * @returns A promise that resolves to the created shipment.
     */
    abstract createShipment(
        shipmentData: ShipmentInsert
    ): Promise<ShipmentBody>;

    /**
     * Updates an existing shipment's status.
     * @param shipmentId The ID of the shipment to update.
     * @param status The new status of the shipment.
     * @returns A promise that resolves to the updated shipment.
     */
    abstract updateShipmentStatus(
        shipmentId: number,
        status: string
    ): Promise<ShipmentBody | null>;

    /**
     * Updates the shipped_at timestamp for a shipment.
     * @param shipmentId The ID of the shipment to update.
     * @param shippedAt The timestamp when the shipment was shipped.
     * @returns A promise that resolves to the updated shipment.
     */
    abstract updateShipmentShippedAt(
        shipmentId: number,
        shippedAt: string
    ): Promise<ShipmentBody | null>;

    /**
     * Updates an existing shipment's address.
     * @param shipmentId The ID of the shipment to update.
     * @param address The new address of the shipment.
     * @returns A promise that resolves to the updated shipment.
     */
    abstract updateShipmentAddress(
        shipmentId: number,
        address: string
    ): Promise<ShipmentBody | null>;

    /**
     * Deletes a shipment by its ID.
     * @param shipmentId The ID of the shipment to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    abstract deleteShipment(shipmentId: number): Promise<boolean>;
}
