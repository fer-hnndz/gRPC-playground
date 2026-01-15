import { Request, Response } from "express";

import { cartItemQuerySchemaToFilters } from "@/helpers/cartItems.mappers";
import CartItemsSQLiteRepository from "@/repos/cart-items-sqlite-repository";
import {
    cartItemsQuerySchema,
    createCartItemSchema,
    updateCartItemSchema
} from "@/schemas/cartItems.schema";
import CartItemsService from "@/services/cart-items-service";

import { CartItemsQuery } from "./types/cartItems.types";

const cartItemsService = new CartItemsService(new CartItemsSQLiteRepository());

export async function getAllCartItems(
    req: Request<{}, {}, {}, CartItemsQuery>,
    res: Response
) {
    const zodResponse = await cartItemsQuerySchema.safeParseAsync(req.query);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid query parameters",
            details: zodResponse.error.errors
        });
    }

    const validatedQuery = zodResponse.data;
    const filters = cartItemQuerySchemaToFilters(validatedQuery);

    const cartItems = await cartItemsService.getAllPagedCartItems(
        validatedQuery.pageSize,
        validatedQuery.offset,
        filters
    );
    const totalCount = await cartItemsService.getTotalCartItemsCount();

    return res.status(200).json({
        items: cartItems,
        totalCount
    });
}

export async function getCartItemById(
    req: Request<{ id: string }>,
    res: Response
) {
    const cartItemId = parseInt(req.params.id);

    if (isNaN(cartItemId)) {
        return res.status(400).json({
            error: "Invalid cart item ID"
        });
    }

    const cartItem = await cartItemsService.getCartItemById(cartItemId);

    if (!cartItem) {
        return res.status(404).json({
            error: "Cart item not found"
        });
    }

    return res.status(200).json(cartItem);
}

export async function getCartItemsByUserId(
    req: Request<{ userId: string }>,
    res: Response
) {
    const userId = parseInt(req.params.userId);

    if (isNaN(userId)) {
        return res.status(400).json({
            error: "Invalid user ID"
        });
    }

    const cartItems = await cartItemsService.getCartItemsByUserId(userId);

    return res.status(200).json({
        items: cartItems,
        totalCount: cartItems.length
    });
}

export async function getCartItemsByProductId(
    req: Request<{ productId: string }>,
    res: Response
) {
    const productId = parseInt(req.params.productId);

    if (isNaN(productId)) {
        return res.status(400).json({
            error: "Invalid product ID"
        });
    }

    const cartItems = await cartItemsService.getCartItemsByProductId(productId);

    return res.status(200).json({
        items: cartItems,
        totalCount: cartItems.length
    });
}

export async function getCartItemByUserAndProduct(
    req: Request<{ userId: string; productId: string }>,
    res: Response
) {
    const userId = parseInt(req.params.userId);
    const productId = parseInt(req.params.productId);

    if (isNaN(userId) || isNaN(productId)) {
        return res.status(400).json({
            error: "Invalid user ID or product ID"
        });
    }

    const cartItem = await cartItemsService.getCartItemByUserAndProduct(
        userId,
        productId
    );

    if (!cartItem) {
        return res.status(404).json({
            error: "Cart item not found"
        });
    }

    return res.status(200).json(cartItem);
}

export async function createCartItem(req: Request, res: Response) {
    const zodResponse = await createCartItemSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid cart item data",
            details: zodResponse.error.errors
        });
    }

    const cartItem = await cartItemsService.createCartItem(zodResponse.data);

    return res.status(201).json(cartItem);
}

export async function updateCartItem(
    req: Request<{ id: string }>,
    res: Response
) {
    const cartItemId = parseInt(req.params.id);

    if (isNaN(cartItemId)) {
        return res.status(400).json({
            error: "Invalid cart item ID"
        });
    }

    const zodResponse = await updateCartItemSchema.safeParseAsync(req.body);

    if (!zodResponse.success) {
        return res.status(400).json({
            error: "Invalid cart item data",
            details: zodResponse.error.errors
        });
    }

    const cartItem = await cartItemsService.updateCartItem(
        cartItemId,
        zodResponse.data
    );

    if (!cartItem) {
        return res.status(404).json({
            error: "Cart item not found"
        });
    }

    return res.status(200).json(cartItem);
}

export async function deleteCartItem(
    req: Request<{ id: string }>,
    res: Response
) {
    const cartItemId = parseInt(req.params.id);

    if (isNaN(cartItemId)) {
        return res.status(400).json({
            error: "Invalid cart item ID"
        });
    }

    const success = await cartItemsService.deleteCartItem(cartItemId);

    if (!success) {
        return res.status(404).json({
            error: "Cart item not found"
        });
    }

    return res.status(204).send();
}
