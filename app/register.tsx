import { theme } from "@/constants/theme";
import { authStyles } from "@/styles/authStyles";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RegisterScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <View style={theme.components.screen.container}>
      <ScrollView contentContainerStyle={authStyles.scrollContent}>
        <View style={authStyles.content}>
          {/* Header */}
          <View style={authStyles.header}>
            <Text style={[theme.components.text.h1, authStyles.title]}>
              Create Account
            </Text>
          </View>

          {/* Form */}
          <View style={authStyles.form}>
            <View style={theme.components.input.container}>
              <Text style={theme.components.input.label}>Full Name</Text>
              <TextInput
                style={theme.components.input.field}
                placeholder="Enter your full name"
                placeholderTextColor={theme.components.input.placeholder.color}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
                autoCorrect={false}
              />
            </View>

            <View style={theme.components.input.container}>
              <Text style={theme.components.input.label}>Email</Text>
              <TextInput
                style={theme.components.input.field}
                placeholder="Enter your email"
                placeholderTextColor={theme.components.input.placeholder.color}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={theme.components.input.container}>
              <Text style={theme.components.input.label}>Password</Text>
              <TextInput
                style={theme.components.input.field}
                placeholder="Create a password"
                placeholderTextColor={theme.components.input.placeholder.color}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={theme.components.input.container}>
              <Text style={theme.components.input.label}>Confirm Password</Text>
              <TextInput
                style={theme.components.input.field}
                placeholder="Confirm your password"
                placeholderTextColor={theme.components.input.placeholder.color}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={[theme.components.button.primary, authStyles.button]}
              onPress={() => router.push("/dashboard")}
            >
              <Text style={theme.components.buttonText.primary}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={authStyles.footer}>
            <Text style={theme.components.text.caption}>
              Already have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={[theme.components.text.link, authStyles.link]}>
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
