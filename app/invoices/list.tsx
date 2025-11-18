import { INVOICES, type Invoice } from "@/constants/invoices";
import { theme } from "@/constants/theme";
import { useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function InvoiceListScreen() {
  const router = useRouter();

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Paid":
        return styles.statusPaid;
      case "Overdue":
        return styles.statusOverdue;
      case "Pending":
        return styles.statusPending;
      default:
        return styles.statusDefault;
    }
  };

  const renderInvoice = ({ item }: { item: Invoice }) => (
    <View style={styles.invoiceCard}>
      <View style={styles.invoiceHeader}>
        <Text style={styles.invoiceNumber}>{item.invoiceNumber}</Text>
        <Text style={styles.invoiceDate}>{item.date}</Text>
        <Text style={styles.invoiceAmount}>${item.amount.toFixed(2)}</Text>
      </View>
      <View style={styles.invoiceFooter}>
        <View style={[styles.statusBadge, getStatusStyle(item.status)]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
        <Text style={styles.invoiceStatus}>{item.status}</Text>
        <Text style={styles.invoiceTotal}>${item.total.toFixed(2)}</Text>
      </View>
    </View>
  );

  return (
    <View style={theme.components.screen.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={theme.components.backButton.container}
        >
          <Text style={theme.components.backButton.text}>←</Text>
        </TouchableOpacity>
        <Text style={theme.components.header.title}>Invoice List</Text>
        <View style={theme.components.layout.placeholder} />
      </View>

      {/* Subheader */}
      <View style={styles.subHeader}>
        <Text style={styles.subHeaderTitle}>Invoice List</Text>
        <TouchableOpacity style={styles.sortButton}>
          <Text style={styles.sortButtonText}>Sort ▼</Text>
        </TouchableOpacity>
      </View>

      {/* Invoice List */}
      <FlatList
        data={INVOICES}
        renderItem={renderInvoice}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    ...theme.components.header.container,
    backgroundColor: theme.colors.background,
  },
  subHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.base,
    paddingVertical: theme.spacing.base,
    backgroundColor: theme.colors.background,
  },
  subHeaderTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
  },
  sortButton: {
    paddingHorizontal: theme.spacing.base,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.base,
  },
  sortButtonText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.sm,
  },
  listContent: {
    padding: theme.spacing.base,
  },
  invoiceCard: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.base,
    marginBottom: theme.spacing.base,
    ...theme.shadows.base,
  },
  invoiceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.sm,
  },
  invoiceNumber: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    flex: 1,
  },
  invoiceDate: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    flex: 1,
    textAlign: "center",
  },
  invoiceAmount: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semiBold,
    color: theme.colors.text,
    flex: 1,
    textAlign: "right",
  },
  invoiceFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 4,
    borderRadius: 9999,
    alignSelf: "flex-start",
  },
  statusPaid: {
    backgroundColor: "#D4EDDA",
  },
  statusOverdue: {
    backgroundColor: "#F8D7DA",
  },
  statusPending: {
    backgroundColor: "#CCE5FF",
  },
  statusDefault: {
    backgroundColor: theme.colors.backgroundSecondary,
  },
  statusText: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text,
  },
  invoiceStatus: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text,
    flex: 1,
    textAlign: "center",
  },
  invoiceTotal: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    flex: 1,
    textAlign: "right",
  },
});
