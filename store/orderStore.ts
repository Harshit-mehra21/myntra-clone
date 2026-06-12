import { create } from "zustand";

export interface Order {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity?: number;
}

interface OrderStore {
  orders: Order[];

  addOrder: (
    order: Order
  ) => void;
}

export const useOrderStore =
  create<OrderStore>((set) => ({

    orders: [],

    addOrder: (
      order
    ) =>

      set((state) => ({

        orders: [
          ...state.orders,
          order,
        ],

      })),
  }));