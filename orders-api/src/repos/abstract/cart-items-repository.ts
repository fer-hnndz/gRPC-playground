import { CartItemBody, CartItemInsert } from "@/db/types";

export type CartItemFilters = {
    userId?: number;
    productId?: number;
    minQuantity?: number;
};

export default abstract class AbstractCartItemsRepository {
    /**
     * Returns all cart items in a paged format.
     * @param pageSize The number of cart items to return. Defaults to 20.
     * @param offset The number of cart items to skip. Defaults to 0.
     * @param filters Optional filters to apply to the cart item query.
     * @returns A promise that resolves to an array of cart items.
     */
    abstract getAllPagedCartItems(
        pageSize?: number,
        offset?: number,
        filters?: CartItemFilters
    ): Promise<Array<CartItemBody>>;

    /**
     * Returns the total count of cart items.
     * @returns A promise that resolves to the total number of cart items.
     */
    abstract getTotalCartItemsCount(): Promise<number>;

    /**
     * Returns a cart item by its ID.
     * @param cartItemId The ID of the cart item to retrieve.
     * @returns A promise that results in the cart item if found, otherwise null.
     */
    abstract getCartItemById(cartItemId: number): Promise<CartItemBody | null>;

    /**
     * Returns all cart items for a specific user.
     * @param userId The ID of the user whose cart items to retrieve.
     * @returns A promise that resolves to an array of cart items.
     */
    abstract getCartItemsByUserId(userId: number): Promise<Array<CartItemBody>>;

    /**
     * Returns all cart items for a specific product.
     * @param productId The ID of the product whose cart items to retrieve.
     * @returns A promise that resolves to an array of cart items.
     */
    abstract getCartItemsByProductId(
        productId: number
    ): Promise<Array<CartItemBody>>;

    /**
     * Returns a specific cart item for a user and product combination.
     * @param userId The ID of the user.
     * @param productId The ID of the product.
     * @returns A promise that resolves to the cart item if found, otherwise null.
     */
    abstract getCartItemByUserAndProduct(
        userId: number,
        productId: number
    ): Promise<CartItemBody | null>;

    /**
     * Creates a new cart item with the specified data.
     * @param cartItemData The data of the cart item to create.
     * @returns A promise that resolves to the created cart item.
     */
    abstract createCartItem(
        cartItemData: CartItemInsert
    ): Promise<CartItemBody>;

    /**
     * Updates an existing cart item's quantity.
     * @param cartItemId The ID of the cart item to update.
     * @param quantity The new quantity of the cart item.
     * @returns A promise that resolves to the updated cart item.
     */
    abstract updateCartItemQuantity(
        cartItemId: number,
        quantity: number
    ): Promise<CartItemBody | null>;

    /**
     * Deletes a cart item by its ID.
     * @param cartItemId The ID of the cart item to delete.
     * @returns A promise that resolves to true if deleted, false otherwise.
     */
    abstract deleteCartItem(cartItemId: number): Promise<boolean>;

    /**
     * Deletes all cart items for a specific user.
     * @param userId The ID of the user whose cart items to delete.
     * @returns A promise that resolves to the number of items deleted.
     */
    abstract deleteCartItemsByUserId(userId: number): Promise<number>;
}
