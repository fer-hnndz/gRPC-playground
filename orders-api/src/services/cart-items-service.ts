import { CartItemBody, CartItemInsert } from "@/db/types";
import AbstractCartItemsRepository, {
    CartItemFilters
} from "@/repos/abstract/cart-items-repository";

export default class CartItemsService {
    private repository: AbstractCartItemsRepository;

    constructor(_repository: AbstractCartItemsRepository) {
        this.repository = _repository;
    }

    /**
     * Returns all cart items in a paged format.
     * @param pageSize The number of cart items to return. Defaults to 20.
     * @param offset The number of cart items to skip. Defaults to 0.
     * @param filters Optional filters to apply to the cart item query.
     * @returns A promise that resolves to an array of cart items.
     */
    async getAllPagedCartItems(
        this: CartItemsService,
        pageSize?: number,
        offset?: number,
        filters?: CartItemFilters
    ): Promise<Array<CartItemBody>> {
        return await this.repository.getAllPagedCartItems(
            pageSize,
            offset,
            filters
        );
    }

    /**
     * Returns the total count of cart items.
     * @returns A promise that resolves to the total number of cart items.
     */
    async getTotalCartItemsCount(): Promise<number> {
        return await this.repository.getTotalCartItemsCount();
    }

    /**
     * Returns a cart item by its ID.
     * @param cartItemId The ID of the cart item to retrieve.
     * @returns A promise that results in the cart item if found, otherwise null.
     */
    async getCartItemById(cartItemId: number): Promise<CartItemBody | null> {
        return await this.repository.getCartItemById(cartItemId);
    }

    /**
     * Returns all cart items for a specific user.
     * @param userId The ID of the user whose cart items to retrieve.
     * @returns A promise that resolves to an array of cart items.
     */
    async getCartItemsByUserId(userId: number): Promise<Array<CartItemBody>> {
        return await this.repository.getCartItemsByUserId(userId);
    }

    /**
     * Returns all cart items for a specific product.
     * @param productId The ID of the product whose cart items to retrieve.
     * @returns A promise that resolves to an array of cart items.
     */
    async getCartItemsByProductId(
        productId: number
    ): Promise<Array<CartItemBody>> {
        return await this.repository.getCartItemsByProductId(productId);
    }

    /**
     * Returns a specific cart item for a user and product combination.
     * @param userId The ID of the user.
     * @param productId The ID of the product.
     * @returns A promise that resolves to the cart item if found, otherwise null.
     */
    async getCartItemByUserAndProduct(
        userId: number,
        productId: number
    ): Promise<CartItemBody | null> {
        return await this.repository.getCartItemByUserAndProduct(
            userId,
            productId
        );
    }

    /**
     * Creates a new cart item with the specified data.
     * @param cartItemData The data of the cart item to create.
     * @returns A promise that resolves to the created cart item.
     */
    async createCartItem(cartItemData: CartItemInsert): Promise<CartItemBody> {
        return await this.repository.createCartItem(cartItemData);
    }

    /**
     * Updates an existing cart item's quantity.
     * @param cartItemId The ID of the cart item to update.
     * @param quantity The new quantity of the cart item.
     * @returns A promise that resolves to the updated cart item.
     */
    async updateCartItemQuantity(
        cartItemId: number,
        quantity: number
    ): Promise<CartItemBody | null> {
        return await this.repository.updateCartItemQuantity(
            cartItemId,
            quantity
        );
    }

    /**
     * Deletes a cart item by its ID.
     * @param cartItemId The ID of the cart item to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    async deleteCartItem(cartItemId: number): Promise<boolean> {
        return await this.repository.deleteCartItem(cartItemId);
    }

    /**
     * Deletes all cart items for a specific user.
     * @param userId The ID of the user whose cart items to delete.
     * @returns A promise that resolves to the number of items deleted.
     */
    async deleteCartItemsByUserId(userId: number): Promise<number> {
        return await this.repository.deleteCartItemsByUserId(userId);
    }
}
