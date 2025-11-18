import { theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

// Only auth-specific layout styles that aren't in theme
export const authStyles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    backgroundColor: theme.colors.backgroundApp,
  },
  content: {
    ...theme.components.screen.content,
    justifyContent: "center",
    backgroundColor: theme.colors.backgroundApp,
  },
  header: {
    alignItems: "center",
    marginBottom: theme.spacing["3xl"],
  },
  title: {
    marginTop: theme.spacing.base,
  },
  form: {
    width: "100%",
    marginBottom: theme.spacing.xl,
  },
  button: {
    marginTop: theme.spacing.sm,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: theme.spacing.xl,
  },
  link: {
    fontSize: theme.typography.fontSize.sm,
  },
});
