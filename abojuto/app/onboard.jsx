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
import RoleCard from "../components/RoleCard";
import { useAuth } from "../hooks/useAuth";

export default function Onboard() {
  const router = useRouter();
  const { login, loading, error } = useAuth();
  const [selectedRole, setSelectedRole] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [staffId, setStaffId] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] = useState(null);

  const swipeRight = Gesture.Pan()
    .runOnJS(true)
    .onEnd((event) => {
      if (event.translationX > 50) router.back();
    });

  const handleLogin = async () => {
    setValidationError(null);

    if (!selectedRole) {
      setValidationError("Please select your role.");
      return;
    }
    if (!staffId || !password) {
      setValidationError("Please fill in all fields.");
      return;
    }

    // ✅ Pass staffId, password AND selectedRole
    const user = await login(staffId, password, selectedRole);
    if (user) {
      router.replace("/(tabs)");
    }
  };

  const displayError = validationError || error;

  const roles = [
    { label: "Doctor", icon: FontAwesome6, iconName: "user-doctor" },
    { label: "Nurse", icon: FontAwesome6, iconName: "user-nurse" },
    { label: "Account", icon: FontAwesome6, iconName: "money-check-dollar" },
    { label: "Admin", icon: MaterialIcons, iconName: "admin-panel-settings" },
  ];

  return (
    <GestureDetector gesture={swipeRight}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.text}>Welcome Back</Text>
          <Text style={{ color: "white", fontSize: 18, marginTop: 20 }}>
            Choose your role and sign in to continue
          </Text>
        </View>

        <Text style={styles.sectionLabel}>What Do You Do?</Text>
        <View style={{ flexDirection: "row", gap: 20 }}>
          {roles.map((role) => (
            <RoleCard
              key={role.label}
              label={role.label}
              icon={role.icon}
              iconName={role.iconName}
              selected={selectedRole === role.label}
              onPress={() => setSelectedRole(role.label)}
            />
          ))}
        </View>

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

        <View style={styles.passwordLabelRow}>
          <View style={styles.labelRow}>
            <FontAwesome6 name="lock" size={18} color="white" />
            <Text style={styles.labelText}>Password</Text>
          </View>
          <Pressable
            onPress={() => router.push("/forgot-password")}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={{ color: "white", fontSize: 14, fontWeight: "700" }}>
              Forgot password?
            </Text>
          </Pressable>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.inputPassword}
            placeholder="Enter your password"
            placeholderTextColor="#2E6B50"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color="#2E6B50"
            />
          </Pressable>
        </View>

        {/* Error message */}
        {displayError && (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={16} color="#FF6B6B" />
            <Text style={styles.errorText}>{displayError}</Text>
          </View>
        )}

        <Pressable
          onPress={handleLogin}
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
                <Text style={styles.buttonText}>Secure Login</Text>
                <MaterialIcons name="login" size={18} color="white" />
              </>
            )}
          </View>
        </Pressable>

        <View style={styles.divider} />

        <View style={{ flexDirection: "row", gap: 10, marginTop: -60 }}>
          <Text style={styles.lastText}>Don't have an account?</Text>
          <Pressable
            onPress={() => router.push("/signup")}
            style={({ pressed }) => [
              styles.contactButton,
              {
                opacity: pressed ? 0.6 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              },
            ]}
          >
            <Text style={styles.contactText}>Sign Up</Text>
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
  header: {
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  text: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#ffffff",
  },
  sectionLabel: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 30,
    alignSelf: "flex-start",
    marginBottom: 10,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    alignSelf: "flex-start",
    marginTop: 20,
    marginBottom: 8,
  },
  passwordLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginTop: 20,
    marginBottom: 8,
  },
  labelText: {
    color: "white",
    fontSize: 14,
    fontWeight: "700",
  },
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
  inputContainer: {
    width: "100%",
    height: 55,
    borderWidth: 1.5,
    borderColor: "white",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "white",
  },
  inputPassword: {
    flex: 1,
    fontSize: 16,
    color: "#2E6B50",
  },
  eyeIcon: { padding: 5 },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    marginTop: 8,
  },
  errorText: {
    color: "#FF6B6B",
    fontSize: 13,
  },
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
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonPressed: {
    opacity: 0.8,
    backgroundColor: "#245540",
  },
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
