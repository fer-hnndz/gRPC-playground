import express from "express";

import {
    createCartItem,
    deleteCartItem,
    getAllCartItems,
    getCartItemById,
    getCartItemByUserAndProduct,
    getCartItemsByProductId,
    getCartItemsByUserId,
    updateCartItem
} from "@/controllers/cartItems-controller";

const cartItemsRouter = express.Router();

cartItemsRouter.get("/", getAllCartItems);
cartItemsRouter.get("/:id", getCartItemById);
cartItemsRouter.get("/user/:userId", getCartItemsByUserId);
cartItemsRouter.get("/product/:productId", getCartItemsByProductId);
cartItemsRouter.get(
    "/user/:userId/product/:productId",
    getCartItemByUserAndProduct
);
cartItemsRouter.post("/", createCartItem);
cartItemsRouter.patch("/:id", updateCartItem);
cartItemsRouter.delete("/:id", deleteCartItem);

export default cartItemsRouter;
