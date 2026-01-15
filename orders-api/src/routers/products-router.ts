import express from "express";

import {
    createProduct,
    getAllProducts,
    getProductById
} from "@/controllers/products-controller";

const productsRouter = express.Router();

productsRouter.get("/", getAllProducts);
productsRouter.get("/:id", getProductById);
productsRouter.post("/", createProduct);

export default productsRouter;
