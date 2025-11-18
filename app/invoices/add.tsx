import { theme } from "@/constants/theme";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AddInvoiceScreen() {
  const router = useRouter();
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!clientName || !amount) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    Alert.alert("Success", "Invoice created successfully!", [
      {
        text: "OK",
        onPress: () => router.replace("/invoices/list"),
      },
    ]);
  };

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
        <Text style={theme.components.header.title}>Add Invoice</Text>
        <View style={theme.components.layout.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          {/* Client Name */}
          <View style={theme.components.input.container}>
            <Text style={theme.components.input.label}>Client Name *</Text>
            <TextInput
              style={theme.components.input.field}
              placeholder="Enter client name"
              placeholderTextColor={theme.components.input.placeholder.color}
              value={clientName}
              onChangeText={setClientName}
              autoCapitalize="words"
            />
          </View>

          {/* Amount */}
          <View style={theme.components.input.container}>
            <Text style={theme.components.input.label}>Amount *</Text>
            <TextInput
              style={theme.components.input.field}
              placeholder="Enter amount"
              placeholderTextColor={theme.components.input.placeholder.color}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </View>

          {/* Description */}
          <View style={theme.components.input.container}>
            <Text style={theme.components.input.label}>Description</Text>
            <TextInput
              style={[theme.components.input.field, styles.textArea]}
              placeholder="Enter description"
              placeholderTextColor={theme.components.input.placeholder.color}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[theme.components.button.primary, styles.submitButton]}
            onPress={handleSubmit}
          >
            <Text style={theme.components.buttonText.primary}>
              Create Invoice
            </Text>
          </TouchableOpacity>

          {/* Cancel Button */}
          <TouchableOpacity
            style={[theme.components.button.outline, styles.cancelButton]}
            onPress={() => router.back()}
          >
            <Text style={theme.components.buttonText.outline}>Cancel</Text>
          </TouchableOpacity>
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
  scrollContent: {
    padding: theme.spacing.xl,
  },
  card: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl,
    ...theme.shadows.md,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: theme.spacing.md,
  },
  submitButton: {
    marginTop: theme.spacing.base,
  },
  cancelButton: {
    marginTop: theme.spacing.md,
  },
});
