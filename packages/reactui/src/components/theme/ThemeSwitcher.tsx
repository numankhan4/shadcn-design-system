"use client";
// Import tokens using require (CommonJS)
const tokens = require("@c4/design-tokens/tokens.js");
import { useState } from "react";
import { Button } from "../ui/Button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";



export function ThemeSwitcher() {
  const themeNames = Object.keys(tokens);
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("light");

  function setThemeVars(theme: "light" | "dark") {
    const themeVars = tokens[theme];
    Object.entries(themeVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value as string);
    });
  }

  const handleThemeChange = (themeName: string) => {
    setCurrentTheme(themeName as "light" | "dark");
    setThemeVars(themeName as "light" | "dark");
  };

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium">Theme:</span>
      <Select value={currentTheme} onValueChange={handleThemeChange}>
        <SelectTrigger className="size-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {themeNames.map((key) => (
            <SelectItem key={key} value={key}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => handleThemeChange("light")}
      >
        Reset
      </Button>
    </div>
  );
}
