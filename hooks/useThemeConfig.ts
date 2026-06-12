"use client";

import { themes } from "@/config/themes";

import {
  useThemeStore,
} from "@/store/themeStore";

export default function useThemeConfig() {

  const theme =
    useThemeStore(
      (state) => state.theme
    );

  return themes[theme];
}