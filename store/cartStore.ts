import { create } from "zustand";

export interface CartItem {

  id: string | number;

  name: string;

  price: number;

  image: string;

  quantity?: number;
}

interface CartStore {

  cart: CartItem[];
  // savedItems: CartItem[];
  addToCart: (
    item: CartItem
  ) => void;

  removeFromCart: (
    id: string | number
  ) => void;

  increaseQuantity: (
    id: string | number
  ) => void;

  decreaseQuantity: (
    id: string | number
  ) => void;

  clearCart: () => void;

  savedItems: CartItem[];

saveForLater: (
  item: CartItem
) => void;

moveToCart: (
  item: CartItem
) => void;

setCart: (
  cart: CartItem[]
) => void;

setSavedItems: (
  items: CartItem[]
) => void;
}

export const useCartStore =
  create<CartStore>(
    (set) => ({

      cart: [],
      savedItems: [],
      // ADD
      addToCart: (
        item
      ) =>

        set((state) => {

          const existing =
            state.cart.find(
              (cartItem) =>
                cartItem.id ===
                item.id
            );

          // IF EXISTS
          if (existing) {

            return {

              cart:
                state.cart.map(
                  (
                    cartItem
                  ) =>

                    cartItem.id ===
                    item.id

                      ? {

                          ...cartItem,

                          quantity:
                            (
                              cartItem.quantity ||
                              1
                            ) + 1,
                        }

                      : cartItem
                ),
            };
          }

          // NEW ITEM
          return {

            cart: [

              ...state.cart,

              {
                ...item,

                quantity: 1,
              },
            ],
          };
        }),

      // REMOVE
      removeFromCart: (
        id
      ) =>

        set((state) => ({

          cart:
            state.cart.filter(
              (item) =>
                item.id !== id
            ),
        })),

      // INCREASE
      increaseQuantity: (
        id
      ) =>

        set((state) => ({

          cart:
            state.cart.map(
              (item) =>

                item.id === id

                  ? {

                      ...item,

                      quantity:
                        (
                          item.quantity ||
                          1
                        ) + 1,
                    }

                  : item
            ),
        })),

      // DECREASE
      decreaseQuantity: (
        id
      ) =>

        set((state) => ({

          cart:
            state.cart
              .map((item) =>

                item.id === id

                  ? {

                      ...item,

                      quantity:
                        (
                          item.quantity ||
                          1
                        ) - 1,
                    }

                  : item
              )

              .filter(
                (item) =>
                  (
                    item.quantity ||
                    1
                  ) > 0
              ),
        })),

        saveForLater: (
  item
) =>

  set((state) => ({

    cart:
      state.cart.filter(
        (cartItem) =>
          cartItem.id !==
          item.id
      ),

    // savedItems: [

    //   ...state.savedItems,

    //   item,
    // ],

    savedItems: state.savedItems.some(
  (saved) => saved.id === item.id
)
  ? state.savedItems
  : [...state.savedItems, item],
  })),


moveToCart: (
  item
) =>

  set((state) => ({

    savedItems:
      state.savedItems.filter(
        (savedItem) =>
          savedItem.id !==
          item.id
      ),

moveToCart: (item) =>
  set((state) => {

    const exists =
      state.cart.find(
        (cartItem) =>
          cartItem.id === item.id
      );

    return {
      savedItems:
        state.savedItems.filter(
          (savedItem) =>
            savedItem.id !== item.id
        ),

      cart: exists
        ? state.cart
        : [...state.cart, item],
    };
  }),
  })),

  setCart: (cart) =>
  set({
    cart,
  }),

setSavedItems: (items) =>
  set({
    savedItems: items,
  }),
  
      // CLEAR
      clearCart: () =>

        set({

          cart: [],
        }),
    }))
;


