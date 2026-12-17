import { extendTheme } from "@chakra-ui/react";

export const brand = {
  50: "#EEF7F1",
  100: "#D7ECDF",
  200: "#B3DAC3",
  300: "#88C2A0",
  400: "#5FA77D",
  500: "#3F8F63",
  600: "#2F7350",
  700: "#255C41",
  800: "#1E4834",
  900: "#163625",
};

export const theme = extendTheme({
  config: {
    initialColorMode: "system",
    useSystemColorMode: false,
  },
  fonts: {
    heading:
      'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    body: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  colors: {
    brand,
  },
  semanticTokens: {
    colors: {
      appBg: { default: "#F1F5F2", _dark: "#10141A" },
      surface: { default: "#FFFFFF", _dark: "#191F28" },
      surfaceMuted: { default: "#F7FAF8", _dark: "#202733" },
      borderSubtle: { default: "#DDE6DF", _dark: "#2D3745" },
      textPrimary: { default: "#1D2A22", _dark: "#EDF3EF" },
      textSecondary: { default: "#5E7064", _dark: "#9FB0A5" },
      accent: { default: "#3F8F63", _dark: "#6DC08E" },
      accentSoft: { default: "#DCEFE3", _dark: "#1F3529" },
    },
  },
  styles: {
    global: {
      body: {
        bg: "appBg",
        color: "textPrimary",
        transition: "background-color 0.2s ease, color 0.2s ease",
      },
      "*::selection": {
        bg: "accentSoft",
        color: "textPrimary",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "semibold",
        borderRadius: "lg",
      },
    },
    Input: {
      defaultProps: {
        focusBorderColor: "brand.500",
      },
    },
    Textarea: {
      defaultProps: {
        focusBorderColor: "brand.500",
      },
    },
  },
});
