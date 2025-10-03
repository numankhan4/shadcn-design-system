"use client";
import { applyTheme, themes, type ThemeName } from "@c4/design-tokens";
import { useState } from "react";
import { Button } from "../ui/Button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>("light");

  const handleThemeChange = (themeName: string) => {
    const theme = themeName as ThemeName;
    setCurrentTheme(theme);
    applyTheme(theme);
  };

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium">Theme:</span>
      <Select value={currentTheme} onValueChange={handleThemeChange}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(themes).map(([key, theme]) => (
            <SelectItem key={key} value={key}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => handleThemeChange("default")}
      >
        Reset
      </Button>
    </div>
  );
}
