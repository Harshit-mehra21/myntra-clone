import { create }
from "zustand";

type ThemeState = {

  theme:
    "light" | "dark";

  setTheme:
    (
      theme:
      "light" | "dark"
    ) => void;

  toggleTheme:
    () => void;
};

export const useThemeStore =
  create<ThemeState>(
    (set, get) => ({

      theme: "light",

      setTheme:
        (theme) =>
          set({ theme }),

      toggleTheme:
        () =>
          set({
            theme:
              get().theme ===
              "light"
                ? "dark"
                : "light",
          }),
    })
  );