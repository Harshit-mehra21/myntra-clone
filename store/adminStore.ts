import { create }
from "zustand";

type AdminStore = {

  isAdmin: boolean;

  loginAdmin:
    () => void;

  logoutAdmin:
    () => void;
};

export const useAdminStore =
  create<AdminStore>(
    (set) => ({

      isAdmin: true,

      loginAdmin:
        () =>
          set({
            isAdmin: true,
          }),

      logoutAdmin:
        () =>
          set({
            isAdmin: false,
          }),
    }))
