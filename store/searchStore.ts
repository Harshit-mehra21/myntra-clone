import { create }
from "zustand";

type SearchStore = {

  search: string;

  category: string;

  maxPrice: number;

  setSearch:
    (value: string) => void;

  setCategory:
    (value: string) => void;

  setMaxPrice:
    (value: number) => void;
};

export const useSearchStore =
  create<SearchStore>(
    (set) => ({

      search: "",

      category: "All",

      maxPrice: 200000,

      setSearch:
        (value) =>
          set({
            search: value,
          }),

      setCategory:
        (value) =>
          set({
            category: value,
          }),

      setMaxPrice:
        (value) =>
          set({
            maxPrice: value,
          }),
    }))
