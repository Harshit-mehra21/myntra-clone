import { create } from "zustand";

type WishlistItem = {

  id: string | number;

  name: string;

  price: number;

  image: string;
};

type WishlistStore = {

  wishlist: WishlistItem[];

  addToWishlist: (
    product: WishlistItem
  ) => void;

  removeFromWishlist: (
    id: string | number
  ) => void;
};

export const useWishlistStore =
  create<WishlistStore>((set) => ({

    wishlist: [],

    addToWishlist: (product) =>

      set((state) => ({

        wishlist: [
          ...state.wishlist,
          product,
        ],

      })),

    removeFromWishlist: (id) =>

      set((state) => ({

        wishlist:
          state.wishlist.filter(
            (item) =>
              item.id !== id
          ),

      })),

  }));