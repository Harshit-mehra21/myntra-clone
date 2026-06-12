// "use client";

// import {
//   useEffect,
// } from "react";

// import {
//   useThemeStore,
// } from "@/store/themeStore";

// export default function ThemeProvider({
//   children,
// }: {
//   children: React.ReactNode;
// }) {

//   const {
//     theme,
//     setTheme,
//   } =
//     useThemeStore();

//   useEffect(() => {

//     const savedTheme =
//       localStorage.getItem(
//         "theme"
//       );

//     if (savedTheme) {

//       setTheme(
//         savedTheme as
//         "light" | "dark"
//       );

//     } else {

//       const systemTheme =
//         window.matchMedia(
//           "(prefers-color-scheme: dark)"
//         ).matches
//           ? "dark"
//           : "light";

//       setTheme(
//         systemTheme
//       );
//     }

//   }, []);

//   useEffect(() => {

//     document.documentElement.classList.remove(
//       "light",
//       "dark"
//     );

//     document.documentElement.classList.add(
//       theme
//     );

//     localStorage.setItem(
//       "theme",
//       theme
//     );

//   }, [theme]);

//   return children
//;
// }


"use client";

import {
  useEffect,
} from "react";

import {
  useThemeStore,
} from "@/store/themeStore";

import {
  requestNotificationPermission,
} from "@/lib/notifications";

export default function ThemeProvider({
  children,
}: {
  children:
    React.ReactNode;
}) {

  const theme =
    useThemeStore(
      (state) =>
        state.theme
    );

  const setTheme =
    useThemeStore(
      (state) =>
        state.setTheme
    );

  useEffect(() => {
requestNotificationPermission();
    const savedTheme =
      localStorage.getItem(
        "theme"
      );

    if (savedTheme) {

      setTheme(
        savedTheme as
          "light" | "dark"
      );

    } else {

      const prefersDark =
        window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;

      setTheme(
        prefersDark
          ? "dark"
          : "light"
      );
    }

  }, []);

  useEffect(() => {

    document.documentElement.classList.remove(
      "light",
      "dark"
    );

    document.documentElement.classList.add(
      theme
    );

    localStorage.setItem(
      "theme",
      theme
    );

  }, [theme]);

  return children;
}