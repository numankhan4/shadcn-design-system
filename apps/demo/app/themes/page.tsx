import {PageHeader, Section} from "@/app/ui";
import {ThemeBrowser, ThemeDocumentation, ThemePreview} from "@/app/features/themes";


export default function ThemesPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Themes"
        description="Theme customization tools with live preview and design token management."
        badge="Interactive"
      />

      <Section 
        title="Theme Browser" 
        description="Switch between different themes and see how they affect the entire application."
      >
        <ThemeBrowser />
      </Section>

      <Section 
        title="Component Preview" 
        description="Preview how all components look in the current theme with interactive examples."
      >
        <ThemePreview />
      </Section>

      <Section
        title="Documentation & Usage" 
        description="Learn how to implement and customize themes in your projects."
      >
        <ThemeDocumentation />
      </Section>
    </div>
  );
}