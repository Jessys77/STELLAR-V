import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

/** Sincroniza tema (light/dark/system) con la clase en <html> */
export function useTheme() {
  const { theme, setResolvedTheme } = useAppStore();

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
      const resolved =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
      document.documentElement.classList.toggle("dark", resolved === "dark");
      setResolvedTheme(resolved);
    };

    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme, setResolvedTheme]);
}
