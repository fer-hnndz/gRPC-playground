import { ShipmentFilters } from "@/repos/abstract/shipments-repository";
import { ShipmentsQuerySchema } from "@/schemas/shipments.schema";

export function shipmentQuerySchemaToFilters(
    query: ShipmentsQuerySchema
): ShipmentFilters {
    return {
        orderId: query.orderId,
        status: query.status,
        hasShipped: query.hasShipped
    };
}
