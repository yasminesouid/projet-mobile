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

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={theme.components.screen.container}>
      <ScrollView contentContainerStyle={authStyles.scrollContent}>
        <View style={authStyles.content}>
          {/* Header */}
          <View style={authStyles.header}>
            <Text style={[theme.components.text.h1, authStyles.title]}>
              Login
            </Text>
          </View>

          {/* Form */}
          <View style={authStyles.form}>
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
                placeholder="Enter your password"
                placeholderTextColor={theme.components.input.placeholder.color}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[theme.components.button.primary, authStyles.button]}
              onPress={() => router.push("/dashboard")}
            >
              <Text style={theme.components.buttonText.primary}>Login</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={authStyles.footer}>
            <Text style={theme.components.text.caption}>
              Don't have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/register")}>
              <Text style={[theme.components.text.link, authStyles.link]}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
