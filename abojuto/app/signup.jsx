import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import RoleCard from "../components/RoleCard";
import { db } from "../config/firebase";
import { useAuth } from "../hooks/useAuth";

export default function Signup() {
  const router = useRouter();
  const { signup, loading, error } = useAuth();

  const [fullName, setFullName] = useState("");
  const [staffId, setStaffId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationError, setValidationError] = useState(null);

  // ✅ Staff ID check states
  const [staffIdChecking, setStaffIdChecking] = useState(false);
  const [staffIdError, setStaffIdError] = useState(null);
  const [staffIdAvailable, setStaffIdAvailable] = useState(false);

  const swipeRight = Gesture.Pan()
    .runOnJS(true)
    .onEnd((event) => {
      if (event.translationX > 50) router.back();
    });

  const roles = [
    { label: "Doctor", icon: FontAwesome6, iconName: "user-doctor" },
    { label: "Nurse", icon: FontAwesome6, iconName: "user-nurse" },
    { label: "Account", icon: FontAwesome6, iconName: "money-check-dollar" },
    { label: "Admin", icon: MaterialIcons, iconName: "admin-panel-settings" },
  ];

  // ✅ Check staffId against Firestore as user types (debounced)
  useEffect(() => {
    setStaffIdError(null);
    setStaffIdAvailable(false);

    if (staffId.length < 2) return; // don't check if too short

    const timer = setTimeout(async () => {
      setStaffIdChecking(true);
      try {
        const q = query(
          collection(db, "users"),
          where("staffId", "==", staffId),
        );
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          setStaffIdError(
            "This Staff ID is already registered. Please use your own assigned Staff ID.",
          );
          setStaffIdAvailable(false);
        } else {
          setStaffIdAvailable(true);
          setStaffIdError(null);
        }
      } catch (e) {
        setStaffIdError("Could not verify Staff ID. Check your connection.");
      } finally {
        setStaffIdChecking(false);
      }
    }, 700); // wait 700ms after user stops typing

    return () => clearTimeout(timer); // cleanup on each keystroke
  }, [staffId]);

  const handleSignup = async () => {
    setValidationError(null);

    if (!selectedRole) {
      setValidationError("Please select your role.");
      return;
    }
    if (!fullName || !staffId || !email || !password || !confirmPassword) {
      setValidationError("Please fill in all fields.");
      return;
    }
    if (staffIdError) {
      setValidationError(
        "Please resolve the Staff ID issue before continuing.",
      );
      return;
    }
    if (!staffIdAvailable) {
      setValidationError("Please wait for Staff ID verification to complete.");
      return;
    }
    if (password !== confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setValidationError("Password must be at least 6 characters.");
      return;
    }

    const user = await signup(email, password, {
      fullName,
      staffId,
      role: selectedRole,
    });
    if (user) {
      router.replace("/(tabs)");
    }
  };

  const displayError = validationError || error;

  return (
    <GestureDetector gesture={swipeRight}>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ alignSelf: "flex-start" }}>
            <Text style={styles.text}>Create Account</Text>
            <Text style={{ color: "white", fontSize: 18, marginTop: 20 }}>
              Fill in your details to get started
            </Text>
          </View>

          {/* Role Selection */}
          <Text style={styles.sectionLabel}>What Do You Do?</Text>
          <View style={{ flexDirection: "row", gap: 12, flexWrap: "wrap" }}>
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

          {/* Full Name */}
          <View style={styles.labelRow}>
            <FontAwesome6 name="user" size={18} color="white" />
            <Text style={styles.labelText}>Full Name</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#2E6B50"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />

          {/* Staff ID */}
          <View style={styles.labelRow}>
            <FontAwesome6 name="id-card" size={18} color="white" />
            <Text style={styles.labelText}>Staff ID</Text>
          </View>

          {/* ✅ Staff ID input with status icon */}
          <View style={styles.staffIdContainer}>
            <TextInput
              style={styles.staffIdInput}
              placeholder="Enter your staff ID"
              placeholderTextColor="#2E6B50"
              value={staffId}
              onChangeText={(text) => {
                setStaffId(text);
                setStaffIdAvailable(false);
                setStaffIdError(null);
              }}
              autoCapitalize="none"
            />
            <View style={styles.staffIdStatus}>
              {staffIdChecking && (
                <ActivityIndicator size="small" color="#2E6B50" />
              )}
              {!staffIdChecking && staffIdAvailable && staffId.length >= 2 && (
                <Ionicons name="checkmark-circle" size={20} color="#2E6B50" />
              )}
              {!staffIdChecking && staffIdError && (
                <Ionicons name="close-circle" size={20} color="#FF6B6B" />
              )}
            </View>
          </View>

          {/* ✅ Staff ID feedback messages */}
          {staffIdChecking && (
            <View style={styles.feedbackRow}>
              <Text style={styles.checkingText}>Verifying Staff ID...</Text>
            </View>
          )}
          {!staffIdChecking && staffIdError && (
            <View style={styles.feedbackRow}>
              <Ionicons name="alert-circle-outline" size={14} color="#FF6B6B" />
              <Text style={styles.staffIdErrorText}>{staffIdError}</Text>
            </View>
          )}
          {!staffIdChecking && staffIdAvailable && staffId.length >= 2 && (
            <View style={styles.feedbackRow}>
              <Ionicons
                name="checkmark-circle-outline"
                size={14}
                color="#D3FFEB"
              />
              <Text style={styles.staffIdSuccessText}>
                Staff ID is available
              </Text>
            </View>
          )}

          {/* Email */}
          <View style={styles.labelRow}>
            <FontAwesome6 name="envelope" size={18} color="white" />
            <Text style={styles.labelText}>Email</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#2E6B50"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Password */}
          <View style={styles.labelRow}>
            <FontAwesome6 name="lock" size={18} color="white" />
            <Text style={styles.labelText}>Password</Text>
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

          {/* Confirm Password */}
          <View style={styles.labelRow}>
            <FontAwesome6 name="lock" size={18} color="white" />
            <Text style={styles.labelText}>Confirm Password</Text>
          </View>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputPassword}
              placeholder="Confirm your password"
              placeholderTextColor="#2E6B50"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <Pressable
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons
                name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#2E6B50"
              />
            </Pressable>
          </View>

          {/* Error */}
          {displayError && (
            <View style={styles.errorContainer}>
              <Ionicons name="alert-circle-outline" size={16} color="#FF6B6B" />
              <Text style={styles.errorText}>{displayError}</Text>
            </View>
          )}

          {/* Button */}
          <Pressable
            onPress={handleSignup}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
              // ✅ dim button if staffId has error or is still checking
              (staffIdError || staffIdChecking) && styles.buttonDisabled,
            ]}
            disabled={!!staffIdError || staffIdChecking}
          >
            <View style={styles.buttonContent}>
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <>
                  <Text style={styles.buttonText}>Create Account</Text>
                  <MaterialIcons name="person-add" size={18} color="white" />
                </>
              )}
            </View>
          </Pressable>

          <View style={styles.divider} />

          <View style={{ flexDirection: "row", gap: 10, marginTop: -60 }}>
            <Text style={styles.lastText}>Already have an account?</Text>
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
        </ScrollView>
      </SafeAreaView>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2E6B50" },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  text: { fontSize: 34, fontWeight: "bold", color: "#ffffff" },
  sectionLabel: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 24,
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

  // ✅ Staff ID specific styles
  staffIdContainer: {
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
  staffIdInput: {
    flex: 1,
    fontSize: 16,
    color: "#2E6B50",
  },
  staffIdStatus: {
    width: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  feedbackRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    marginTop: 5,
  },
  checkingText: {
    color: "#ffffff90",
    fontSize: 12,
  },
  staffIdErrorText: {
    color: "#FF6B6B",
    fontSize: 12,
    flex: 1,
  },
  staffIdSuccessText: {
    color: "#D3FFEB",
    fontSize: 12,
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
  inputPassword: { flex: 1, fontSize: 16, color: "#2E6B50" },
  eyeIcon: { padding: 5 },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    marginTop: 10,
  },
  errorText: { color: "#FF6B6B", fontSize: 13 },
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
  buttonDisabled: {
    opacity: 0.5,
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
