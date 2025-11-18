/**
 * Centralized Theme Configuration
 *
 * This file contains all the design tokens for the app:
 * - Colors (primary, secondary, backgrounds, text, etc.)
 * - Typography (font sizes, weights, families)
 * - Spacing (padding, margins, gaps)
 * - Component styles (buttons, inputs, cards, etc.)
 *
 * Modify values here to update styles across the entire app.
 */

import { Platform } from "react-native";

// ============================================
// LEGACY COLORS (for backward compatibility)
// ============================================
const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#11181C",
    background: "#fff",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// ============================================
// NEW THEME SYSTEM
// ============================================

// Colors
export const colors = {
  // Primary colors
  primary: "#0a7ea4",
  primaryDark: "#086a8a",
  primaryLight: "#0d9bc7",

  // Secondary colors
  secondary: "#687076",
  secondaryDark: "#4a4f54",
  secondaryLight: "#8a9096",

  // Background colors
  background: "#FFFFFF",
  backgroundApp: "#F5F7FA",
  backgroundSecondary: "#F2F2F7",
  backgroundTertiary: "#E5E5EA",

  // Text colors
  text: "#11181C",
  textSecondary: "#687076",
  textTertiary: "#9BA1A6",
  textInverse: "#FFFFFF",

  // Status colors
  success: "#34C759",
  error: "#FF3B30",
  warning: "#FF9500",
  info: "#007AFF",

  // Border colors
  border: "#E5E5EA",
  borderLight: "#F2F2F7",
  borderDark: "#C7C7CC",

  // Overlay colors
  overlay: "rgba(0, 0, 0, 0.5)",
  overlayLight: "rgba(0, 0, 0, 0.1)",
};

// Typography
export const typography = {
  // Font families
  fontFamily: {
    regular: "System",
    medium: "System",
    bold: "System",
    semiBold: "System",
  },

  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 28,
    "4xl": 32,
  },

  // Font weights
  fontWeight: {
    regular: "400" as const,
    medium: "500" as const,
    semiBold: "600" as const,
    bold: "700" as const,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

// Spacing
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  "4xl": 48,
};

// Border Radius
export const borderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

// Shadows
export const shadows = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  base: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
};

// Component Styles
export const components = {
  // Button styles
  button: {
    primary: {
      backgroundColor: colors.primary,
      borderRadius: borderRadius.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
      minHeight: 54,
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
    secondary: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: borderRadius.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
      minHeight: 54,
      justifyContent: "center" as const,
      alignItems: "center" as const,
      borderWidth: 1,
      borderColor: colors.border,
    },
    outline: {
      backgroundColor: "transparent",
      borderRadius: borderRadius.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
      minHeight: 54,
      justifyContent: "center" as const,
      alignItems: "center" as const,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    text: {
      backgroundColor: "transparent",
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.base,
      minHeight: 44,
      justifyContent: "center" as const,
      alignItems: "center" as const,
    },
  },

  buttonText: {
    primary: {
      color: colors.textInverse,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semiBold,
    },
    secondary: {
      color: colors.text,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semiBold,
    },
    outline: {
      color: colors.primary,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semiBold,
    },
    text: {
      color: colors.primary,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semiBold,
    },
  },

  // Input styles
  input: {
    container: {
      marginBottom: spacing.lg,
    },
    label: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semiBold,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    field: {
      height: 50,
      borderRadius: borderRadius.md,
      paddingHorizontal: spacing.base,
      fontSize: typography.fontSize.base,
      backgroundColor: colors.backgroundSecondary,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.borderLight,
    },
    fieldFocused: {
      borderColor: colors.primary,
      borderWidth: 2,
    },
    placeholder: {
      color: colors.textSecondary,
    },
  },

  // Card styles
  card: {
    container: {
      backgroundColor: colors.background,
      borderRadius: borderRadius.md,
      padding: spacing.xl,
      ...shadows.base,
    },
    header: {
      marginBottom: spacing.base,
    },
    title: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.bold,
      color: colors.text,
    },
  },

  // Screen/Container styles
  screen: {
    container: {
      flex: 1,
      backgroundColor: colors.backgroundApp,
    },
    content: {
      flex: 1,
      padding: spacing.xl,
    },
  },

  // Header styles
  header: {
    container: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      justifyContent: "space-between" as const,
      paddingHorizontal: spacing.base,
      paddingVertical: spacing.xl,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    title: {
      fontSize: typography.fontSize["2xl"],
      fontWeight: typography.fontWeight.bold,
      color: colors.text,
      marginBottom: 0,
    },
  },

  // Back button styles
  backButton: {
    container: {
      padding: spacing.sm,
    },
    text: {
      fontSize: 24,
      color: colors.text,
    },
  },

  // Action button styles
  actionButton: {
    container: {
      paddingHorizontal: spacing.base,
      paddingVertical: spacing.sm,
    },
    text: {
      color: colors.primary,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semiBold,
    },
  },

  // Form styles
  form: {
    container: {
      flex: 1,
    },
  },

  // Layout helpers
  layout: {
    placeholder: {
      width: 40,
    },
  },

  // Text styles
  text: {
    h1: {
      fontSize: typography.fontSize["3xl"],
      fontWeight: typography.fontWeight.bold,
      color: colors.text,
      marginBottom: spacing.base,
    },
    h2: {
      fontSize: typography.fontSize["2xl"],
      fontWeight: typography.fontWeight.bold,
      color: colors.text,
      marginBottom: spacing.base,
    },
    h3: {
      fontSize: typography.fontSize.xl,
      fontWeight: typography.fontWeight.semiBold,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    body: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.regular,
      color: colors.text,
    },
    bodySecondary: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.regular,
      color: colors.textSecondary,
    },
    caption: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.regular,
      color: colors.textSecondary,
    },
    link: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semiBold,
      color: colors.primary,
    },
  },
};

// ============================================
// EXPORT DEFAULT THEME
// ============================================
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  components,
};

export default theme;
