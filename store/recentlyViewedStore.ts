import { create } from "zustand";

export interface RecentlyViewedItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  viewedAt: number;
}

interface RecentlyViewedStore {
  items: RecentlyViewedItem[];

  addViewedProduct: (
    product: RecentlyViewedItem
  ) => void;

  loadHistory: () => void;

  clearHistory: () => void;
}

export const useRecentlyViewedStore =
  create<RecentlyViewedStore>((set) => ({

    items: [],

    addViewedProduct: (product) =>

      set((state) => {

        const filtered =
          state.items.filter(
            (item) =>
              item.id !== product.id
          );

        const updated = [
          {
            ...product,
            viewedAt: Date.now(),
          },
          ...filtered,
        ].slice(0, 20);

        localStorage.setItem(
          "recentlyViewed",
          JSON.stringify(updated)
        );

        return {
          items: updated,
        };
      }),

    loadHistory: () => {

      const saved =
        localStorage.getItem(
          "recentlyViewed"
        );

      if (saved) {

        set({
          items: JSON.parse(saved),
        });

      }
    },

    clearHistory: () => {

      localStorage.removeItem(
        "recentlyViewed"
      );

      set({
        items: [],
      });
    },

  }));