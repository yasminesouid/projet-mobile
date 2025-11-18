import { INVOICES } from "@/constants/invoices";
import { theme } from "@/constants/theme";
import { useRouter } from "expo-router";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { BarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

// Group invoices by month
const groupInvoicesByMonth = () => {
  const monthlyData: { [key: string]: number } = {};

  INVOICES.forEach((invoice) => {
    const date = new Date(invoice.date);
    // Use shorter format: just month abbreviation
    const month = date.toLocaleDateString("en-US", {
      month: "short",
    });

    if (!monthlyData[month]) {
      monthlyData[month] = 0;
    }
    monthlyData[month] += invoice.total;
  });

  return monthlyData;
};

const monthlyData = groupInvoicesByMonth();
const chartData = {
  labels: Object.keys(monthlyData),
  datasets: [
    {
      data: Object.values(monthlyData),
    },
  ],
};

// Calculate total invoices and total amount
const totalInvoices = INVOICES.length;
const totalAmount = INVOICES.reduce((sum, invoice) => sum + invoice.total, 0);

const chartConfig = {
  backgroundColor: theme.colors.background,
  backgroundGradientFrom: theme.colors.background,
  backgroundGradientTo: theme.colors.background,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(10, 126, 164, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(17, 24, 28, ${opacity})`,
  style: {
    borderRadius: theme.borderRadius.md,
  },
  propsForLabels: {
    fontSize: 10,
  },
  barPercentage: 0.5,
};

export default function ReportsScreen() {
  const router = useRouter();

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
        <Text style={theme.components.header.title}>Reports</Text>
        <View style={theme.components.layout.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Invoices</Text>
            <Text style={styles.summaryValue}>{totalInvoices}</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Amount</Text>
            <Text style={styles.summaryValue}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* Chart Section */}
        <View style={styles.chartSection}>
          <Text style={styles.chartTitle}>Invoice Amounts by Month</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chartScrollContent}
          >
            <BarChart
              data={chartData}
              width={Math.max(
                screenWidth - theme.spacing.xl * 2,
                chartData.labels.length * 60
              )}
              height={320}
              chartConfig={chartConfig}
              style={styles.chart}
              showValuesOnTopOfBars
              fromZero
              yAxisLabel="$"
              yAxisSuffix=""
            />
          </ScrollView>
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendColor,
                { backgroundColor: theme.colors.primary },
              ]}
            />
            <Text style={styles.legendText}>Invoice Amount</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    ...theme.components.header.container,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.xl,
  },
  summaryContainer: {
    flexDirection: "row",
    gap: theme.spacing.base,
    marginBottom: theme.spacing["2xl"],
  },
  summaryCard: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
    ...theme.shadows.base,
  },
  summaryLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  summaryValue: {
    fontSize: theme.typography.fontSize["2xl"],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
  },
  chartSection: {
    marginBottom: theme.spacing["2xl"],
  },
  chartTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  chartScrollContent: {
    paddingRight: theme.spacing.xl,
  },
  chart: {
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.base,
  },
  legend: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: theme.borderRadius.sm,
  },
  legendText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text,
  },
});
