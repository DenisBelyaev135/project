import type { Preview } from "@storybook/react-vite";
// Load tokens so every story renders with the design system's variables.
import "../src/tokens/tokens.css";

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i } },
  },
  globalTypes: {
    theme: {
      description: "Design system theme",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      document.documentElement.setAttribute("data-theme", context.globals.theme);
      document.body.style.background = "var(--ds-color-bg)";
      document.body.style.color = "var(--ds-color-text)";
      return Story();
    },
  ],
};

export default preview;
