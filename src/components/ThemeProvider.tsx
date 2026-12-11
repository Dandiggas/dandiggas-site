"use client";

import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const firstTheme = ["/", "/tech", "/music", "/about"].includes(usePathname()) ? "light" : "system";
  return (
    <NextThemesProvider attribute="class" defaultTheme={firstTheme} enableSystem>
      {children}
    </NextThemesProvider>
  );
}
