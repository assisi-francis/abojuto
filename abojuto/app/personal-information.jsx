import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../config/firebase";
import { useAuth } from "../hooks/useAuth";

const roleIcon = (role) => {
  switch (role) {
    case "Doctor":
      return { lib: "fa6", name: "user-doctor" };
    case "Nurse":
      return { lib: "fa6", name: "user-nurse" };
    case "Account":
      return { lib: "fa6", name: "money-check-dollar" };
    case "Admin":
      return { lib: "material", name: "admin-panel-settings" };
    default:
      return { lib: "fa6", name: "user" };
  }
};

const getInitials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  return parts.length >= 2
    ? parts[0][0].toUpperCase() + parts[1][0].toUpperCase()
    : parts[0][0].toUpperCase();
};

const InfoRow = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <View style={styles.infoIconBox}>
      <Ionicons name={icon} size={18} color="#2E6B50" />
    </View>
    <View style={styles.infoContent}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value ?? "—"}</Text>
    </View>
  </View>
);

export default function PersonalInformation() {
  const router = useRouter();
  const { getUserProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (user) {
        const data = await getUserProfile(user.uid);
        setProfile(data);
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const icon = roleIcon(profile?.role);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E6B50" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            pressed && { opacity: 0.6 },
          ]}
        >
          <Ionicons name="chevron-back" size={22} color="#2E6B50" />
        </Pressable>
        <Text style={styles.headerTitle}>Personal Information</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar Card */}
        <View style={styles.avatarCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {getInitials(profile?.fullName)}
            </Text>
          </View>
          <Text style={styles.fullName}>{profile?.fullName ?? "Unknown"}</Text>
          <View style={styles.roleBadge}>
            {icon.lib === "material" ? (
              <MaterialIcons name={icon.name} size={13} color="#2E6B50" />
            ) : (
              <FontAwesome6 name={icon.name} size={13} color="#2E6B50" />
            )}
            <Text style={styles.roleText}>{profile?.role ?? "—"}</Text>
          </View>
        </View>

        {/* Account Details Section */}
        <Text style={styles.sectionTitle}>Account Details</Text>
        <View style={styles.card}>
          <InfoRow
            icon="person-outline"
            label="Full Name"
            value={profile?.fullName}
          />
          <View style={styles.divider} />
          <InfoRow
            icon="id-card-outline"
            label="Staff ID"
            value={profile?.staffId}
          />
          <View style={styles.divider} />
          <InfoRow
            icon="mail-outline"
            label="Email Address"
            value={profile?.email}
          />
          <View style={styles.divider} />
          <InfoRow
            icon="briefcase-outline"
            label="Role"
            value={profile?.role}
          />
        </View>

        {/* Account Activity Section */}
        <Text style={styles.sectionTitle}>Account Activity</Text>
        <View style={styles.card}>
          <InfoRow
            icon="calendar-outline"
            label="Account Created"
            value={
              profile?.createdAt
                ? new Date(profile.createdAt).toDateString()
                : "—"
            }
          />
          <View style={styles.divider} />
          <InfoRow
            icon="checkmark-circle-outline"
            label="Account Status"
            value="Active"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5FAF7", paddingHorizontal: 20 },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5FAF7",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2E6B5015",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2E6B50",
  },
  avatarCard: {
    backgroundColor: "#2E6B50",
    borderRadius: 16,
    alignItems: "center",
    paddingVertical: 28,
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: { fontSize: 28, fontWeight: "bold", color: "#2E6B50" },
  fullName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
  },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#ffffff25",
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
  },
  roleText: { fontSize: 13, fontWeight: "600", color: "white" },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#888",
    marginBottom: 8,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    overflow: "hidden",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
  },
  infoIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#2E6B5012",
    justifyContent: "center",
    alignItems: "center",
  },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 12, color: "#999", marginBottom: 3 },
  infoValue: { fontSize: 15, fontWeight: "600", color: "#333" },
  divider: { height: 1, backgroundColor: "#f0f0f0", marginLeft: 66 },
});
