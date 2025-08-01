import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import * as LocalAuthentication from "expo-local-authentication";
import { Ionicons } from "@expo/vector-icons";
import React from "react";

export default function Index() {
  const router = useRouter();

  const handleBiometricAuth = async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();

    if (!compatible || !enrolled) {
      Alert.alert("Error", "Biometric authentication not supported or set up.");
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login with Fingerprint",
      fallbackLabel: "Use passcode",
    });

    if (result.success) {
      router.replace("/calculator");
    } else {
      Alert.alert("Failed", "Authentication unsuccessful.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#f0f0fa" />
      <Text style={styles.title}>Calculator</Text>

      <TouchableOpacity style={styles.button} onPress={handleBiometricAuth}>
        <Text style={styles.buttonText}>Unlock Calculator</Text>
      </TouchableOpacity>

      <Ionicons name="finger-print" size={80} color="lightgreen" style={styles.icon} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0fa",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 30,
    color: "#333",
  },
  button: {
    backgroundColor: "lightgreen",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  buttonText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "500",
  },
  icon: {
    marginTop: 40,
  },
});
