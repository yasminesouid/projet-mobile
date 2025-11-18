import { theme } from "@/constants/theme";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DashboardScreen() {
  const router = useRouter();

  const handleAddInvoice = () => {
    router.push("/invoices/add");
  };

  const handleViewInvoices = () => {
    router.push("/invoices/list");
  };

  const handleViewReports = () => {
    router.push("/reports");
  };

  const handleLogout = () => {
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Dashboard</Text>

        <View style={styles.card}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[theme.components.button.outline, styles.button]}
              onPress={handleAddInvoice}
            >
              <Text style={theme.components.buttonText.outline}>
                Add Invoice
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[theme.components.button.outline, styles.button]}
              onPress={handleViewInvoices}
            >
              <Text style={theme.components.buttonText.outline}>
                View Invoices
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[theme.components.button.outline, styles.button]}
              onPress={handleViewReports}
            >
              <Text style={theme.components.buttonText.outline}>
                View Reports
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Footer with Logout */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...theme.components.screen.container,
  },
  content: {
    ...theme.components.screen.content,
    justifyContent: "center",
  },
  title: {
    ...theme.components.text.h1,
    textAlign: "center",
    marginBottom: theme.spacing.xl,
  },
  card: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl,
    ...theme.shadows.md,
  },
  buttonContainer: {
    gap: theme.spacing.base,
  },
  button: {
    width: "100%",
  },
  footer: {
    padding: theme.spacing.xl,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.background,
  },
  logoutButton: {
    ...theme.components.button.outline,
    borderColor: theme.colors.error,
  },
  logoutText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semiBold,
  },
});
