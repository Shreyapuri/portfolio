"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <Button aria-label="Theme" size="icon" variant="outline">
        <Monitor />
      </Button>
    );
  }

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <Button aria-label="Toggle color theme" size="icon" variant="outline" onClick={() => setTheme(nextTheme)}>
      {theme === "dark" ? <Sun /> : <Moon />}
    </Button>
  );
}
