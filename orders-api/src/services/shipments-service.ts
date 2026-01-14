import { ShipmentBody, ShipmentInsert } from "@/db/types";
import AbstractShipmentsRepository, {
    ShipmentFilters
} from "@/repos/abstract/shipments-repository";

export default class ShipmentsService {
    private repository: AbstractShipmentsRepository;

    constructor(_repository: AbstractShipmentsRepository) {
        this.repository = _repository;
    }

    /**
     * Returns all shipments in a paged format.
     * @param pageSize The number of shipments to return. Defaults to 20.
     * @param offset The number of shipments to skip. Defaults to 0.
     * @param filters Optional filters to apply to the shipment query.
     * @returns A promise that resolves to an array of shipments.
     */
    async getAllPagedShipments(
        this: ShipmentsService,
        pageSize?: number,
        offset?: number,
        filters?: ShipmentFilters
    ): Promise<Array<ShipmentBody>> {
        return await this.repository.getAllPagedShipments(
            pageSize,
            offset,
            filters
        );
    }

    /**
     * Returns the total count of shipments.
     * @returns A promise that resolves to the total number of shipments.
     */
    async getTotalShipmentsCount(): Promise<number> {
        return await this.repository.getTotalShipmentsCount();
    }

    /**
     * Returns a shipment by its ID.
     * @param shipmentId The ID of the shipment to retrieve.
     * @returns A promise that results in the shipment if found, otherwise null.
     */
    async getShipmentById(shipmentId: number): Promise<ShipmentBody | null> {
        return await this.repository.getShipmentById(shipmentId);
    }

    /**
     * Returns all shipments for a specific order.
     * @param orderId The ID of the order whose shipments to retrieve.
     * @returns A promise that resolves to an array of shipments.
     */
    async getShipmentsByOrderId(orderId: number): Promise<Array<ShipmentBody>> {
        return await this.repository.getShipmentsByOrderId(orderId);
    }

    /**
     * Returns all shipments by status.
     * @param status The status to filter by.
     * @returns A promise that resolves to an array of shipments.
     */
    async getShipmentsByStatus(status: string): Promise<Array<ShipmentBody>> {
        return await this.repository.getShipmentsByStatus(status);
    }

    /**
     * Creates a new shipment with the specified data.
     * @param shipmentData The data of the shipment to create.
     * @returns A promise that resolves to the created shipment.
     */
    async createShipment(shipmentData: ShipmentInsert): Promise<ShipmentBody> {
        return await this.repository.createShipment(shipmentData);
    }

    /**
     * Updates an existing shipment's status.
     * @param shipmentId The ID of the shipment to update.
     * @param status The new status of the shipment.
     * @returns A promise that resolves to the updated shipment.
     */
    async updateShipmentStatus(
        shipmentId: number,
        status: string
    ): Promise<ShipmentBody | null> {
        return await this.repository.updateShipmentStatus(shipmentId, status);
    }

    /**
     * Updates the shipped_at timestamp for a shipment.
     * @param shipmentId The ID of the shipment to update.
     * @param shippedAt The timestamp when the shipment was shipped.
     * @returns A promise that resolves to the updated shipment.
     */
    async updateShipmentShippedAt(
        shipmentId: number,
        shippedAt: string
    ): Promise<ShipmentBody | null> {
        return await this.repository.updateShipmentShippedAt(
            shipmentId,
            shippedAt
        );
    }

    /**
     * Updates an existing shipment's address.
     * @param shipmentId The ID of the shipment to update.
     * @param address The new address of the shipment.
     * @returns A promise that resolves to the updated shipment.
     */
    async updateShipmentAddress(
        shipmentId: number,
        address: string
    ): Promise<ShipmentBody | null> {
        return await this.repository.updateShipmentAddress(shipmentId, address);
    }

    /**
     * Deletes a shipment by its ID.
     * @param shipmentId The ID of the shipment to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    async deleteShipment(shipmentId: number): Promise<boolean> {
        return await this.repository.deleteShipment(shipmentId);
    }
}
