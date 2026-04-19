"use client";

import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export default function ModeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const cycleTheme = () => {
    const current = theme === "system" ? resolvedTheme : theme;
    setTheme(current === "dark" ? "light" : "dark");
  };

  const current = theme === "system" ? resolvedTheme : theme;

  return (
    <Button onClick={cycleTheme} variant="ghost" size="icon">
      {current === "dark" ? <RiMoonLine /> : <RiSunLine />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
