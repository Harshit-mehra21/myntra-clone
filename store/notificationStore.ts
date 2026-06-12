import { create } from "zustand";

interface NotificationStore {
  permission: NotificationPermission;
  setPermission: (
    permission: NotificationPermission
  ) => void;
}

export const useNotificationStore =
  create<NotificationStore>((set) => ({
    permission: "default",

    setPermission: (permission) =>
      set({ permission }),
  }));