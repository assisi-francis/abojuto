import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../hooks/useAuth";

export default function ForgotPassword() {
  const router = useRouter();
  const { resetPassword, loading, error } = useAuth();

  const [staffId, setStaffId] = useState("");
  const [success, setSuccess] = useState(false);
  const [validationError, setValidationError] = useState(null);

  const swipeRight = Gesture.Pan()
    .runOnJS(true)
    .onEnd((event) => {
      if (event.translationX > 50) router.back();
    });

  const handleReset = async () => {
    setValidationError(null);

    if (!staffId) {
      setValidationError("Please enter your Staff ID.");
      return;
    }

    // ✅ Pass staffId — hook looks up email from Firestore
    const result = await resetPassword(staffId);
    if (result) setSuccess(true);
  };

  const displayError = validationError || error;

  return (
    <GestureDetector gesture={swipeRight}>
      <SafeAreaView style={styles.container}>
        <View style={{ alignSelf: "flex-start" }}>
          <Text style={styles.text}>Forgot Password</Text>
          <Text style={{ color: "white", fontSize: 18, marginTop: 20 }}>
            Enter your Staff ID and we'll send a reset link to your registered
            email
          </Text>
        </View>

        {/* Staff ID */}
        <View style={styles.labelRow}>
          <FontAwesome6 name="id-card" size={18} color="white" />
          <Text style={styles.labelText}>Staff ID</Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Enter your staff ID"
          placeholderTextColor="#2E6B50"
          value={staffId}
          onChangeText={setStaffId}
          autoCapitalize="none"
        />

        {/* Error */}
        {displayError && (
          <View style={styles.messageContainer}>
            <Ionicons name="alert-circle-outline" size={16} color="#FF6B6B" />
            <Text style={styles.errorText}>{displayError}</Text>
          </View>
        )}

        {/* Success */}
        {success && (
          <View style={styles.messageContainer}>
            <Ionicons
              name="checkmark-circle-outline"
              size={16}
              color="#D3FFEB"
            />
            <Text style={styles.successText}>
              Reset link sent! Check your registered email inbox.
            </Text>
          </View>
        )}

        {/* Button */}
        <Pressable
          onPress={handleReset}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <View style={styles.buttonContent}>
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Text style={styles.buttonText}>Send Reset Link</Text>
                <MaterialIcons name="lock-reset" size={18} color="white" />
              </>
            )}
          </View>
        </Pressable>

        <View style={styles.divider} />

        <View style={{ flexDirection: "row", gap: 10, marginTop: -60 }}>
          <Text style={styles.lastText}>Remembered your password?</Text>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.contactButton,
              {
                opacity: pressed ? 0.6 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              },
            ]}
          >
            <Text style={styles.contactText}>Sign In</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2E6B50",
    paddingHorizontal: 20,
  },
  text: { fontSize: 34, fontWeight: "bold", color: "#ffffff" },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    alignSelf: "flex-start",
    marginTop: 30,
    marginBottom: 8,
  },
  labelText: { color: "white", fontSize: 14, fontWeight: "700" },
  input: {
    width: "100%",
    height: 55,
    borderWidth: 1.5,
    borderColor: "white",
    borderRadius: 10,
    paddingHorizontal: 15,
    color: "#2E6B50",
    fontSize: 16,
    backgroundColor: "white",
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    marginTop: 10,
  },
  errorText: { color: "#FF6B6B", fontSize: 13 },
  successText: { color: "#D3FFEB", fontSize: 13, flex: 1 },
  button: {
    width: "100%",
    height: 60,
    backgroundColor: "#2E6B50",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "white",
    marginTop: 30,
  },
  buttonContent: { flexDirection: "row", alignItems: "center", gap: 8 },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
  buttonPressed: { opacity: 0.8, backgroundColor: "#245540" },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "white",
    marginVertical: 70,
  },
  lastText: { color: "white", fontSize: 14, fontWeight: "700" },
  contactText: { color: "#D3FFEB", fontSize: 14, fontWeight: "700" },
  contactButton: { paddingHorizontal: 4, paddingVertical: 2 },
});
