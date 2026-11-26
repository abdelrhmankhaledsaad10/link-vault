import { useEffect } from "react";
import { useThemeStore } from "../store/useThemeStore";

export function useThemeSync() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);
}
