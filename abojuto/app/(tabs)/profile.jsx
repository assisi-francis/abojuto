import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../../config/firebase";
import { useAuth } from "../../hooks/useAuth";

const menuItems = [
  { label: "Personal Information", icon: "person-outline" },
  { label: "Change Password", icon: "lock-closed-outline" },
  { label: "Notifications", icon: "notifications-outline" },
  { label: "Privacy & Security", icon: "shield-checkmark-outline" },
  { label: "Help & Support", icon: "help-circle-outline" },
  { label: "About Àbójútó", icon: "information-circle-outline" },
];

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

export default function Profile() {
  const router = useRouter();
  const { logout, getUserProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [showPersonalInfo, setShowPersonalInfo] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (user) {
        const data = await getUserProfile(user.uid);
        setProfile(data);
      }
      setProfileLoading(false);
    };
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await logout();
    router.replace("/onboard");
  };

  const handleMenuPress = (label) => {
    if (label === "Personal Information") setShowPersonalInfo(true);
    if (label === "About Àbójútó") setShowAbout(true);
  };

  const icon = roleIcon(profile?.role);

  if (profileLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E6B50" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {getInitials(profile?.fullName)}
            </Text>
          </View>
          <Text style={styles.name}>{profile?.fullName ?? "Unknown"}</Text>
          <View style={styles.roleBadge}>
            {icon.lib === "material" ? (
              <MaterialIcons name={icon.name} size={12} color="#2E6B50" />
            ) : (
              <FontAwesome6 name={icon.name} size={12} color="#2E6B50" />
            )}
            <Text style={styles.roleText}>{profile?.role ?? "—"}</Text>
          </View>
        </View>

        {/* Info Cards */}
        <View style={styles.infoCardRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>Staff ID</Text>
            <Text style={styles.infoCardValue}>{profile?.staffId ?? "—"}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>Email</Text>
            <Text style={styles.infoCardValue} numberOfLines={1}>
              {profile?.email ?? "—"}
            </Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoCardLabel}>Role</Text>
            <Text style={styles.infoCardValue}>{profile?.role ?? "—"}</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <Pressable
              key={item.label}
              onPress={() => handleMenuPress(item.label)}
              style={({ pressed }) => [
                styles.menuItem,
                pressed && { opacity: 0.6 },
                index === menuItems.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <Ionicons name={item.icon} size={20} color="#2E6B50" />
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={16} color="#ccc" />
            </Pressable>
          ))}
        </View>

        {/* Logout */}
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Ionicons name="log-out-outline" size={20} color="white" />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>

      {/* Personal Information Modal */}
      <Modal
        visible={showPersonalInfo}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPersonalInfo(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setShowPersonalInfo(false)}
        />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Personal Information</Text>
            <Pressable
              onPress={() => setShowPersonalInfo(false)}
              style={({ pressed }) => [
                styles.closeButton,
                pressed && { opacity: 0.6 },
              ]}
            >
              <Ionicons name="close" size={20} color="#2E6B50" />
            </Pressable>
          </View>

          <View style={styles.sheetAvatarRow}>
            <View style={styles.sheetAvatar}>
              <Text style={styles.sheetAvatarText}>
                {getInitials(profile?.fullName)}
              </Text>
            </View>
            <View>
              <Text style={styles.sheetName}>{profile?.fullName ?? "—"}</Text>
              <View style={styles.sheetRoleBadge}>
                {icon.lib === "material" ? (
                  <MaterialIcons name={icon.name} size={11} color="#2E6B50" />
                ) : (
                  <FontAwesome6 name={icon.name} size={11} color="#2E6B50" />
                )}
                <Text style={styles.sheetRoleText}>{profile?.role ?? "—"}</Text>
              </View>
            </View>
          </View>

          <View style={styles.sheetDivider} />

          <InfoRow
            icon="person-outline"
            label="Full Name"
            value={profile?.fullName}
          />
          <View style={styles.rowDivider} />
          <InfoRow
            icon="id-card-outline"
            label="Staff ID"
            value={profile?.staffId}
          />
          <View style={styles.rowDivider} />
          <InfoRow
            icon="mail-outline"
            label="Email Address"
            value={profile?.email}
          />
          <View style={styles.rowDivider} />
          <InfoRow
            icon="briefcase-outline"
            label="Role"
            value={profile?.role}
          />
          <View style={styles.rowDivider} />
          <InfoRow
            icon="calendar-outline"
            label="Member Since"
            value={
              profile?.createdAt
                ? new Date(profile.createdAt).toDateString()
                : "—"
            }
          />
          <View style={styles.rowDivider} />
          <InfoRow
            icon="checkmark-circle-outline"
            label="Account Status"
            value="Active"
          />
        </View>
      </Modal>

      {/* About Àbójútó Modal */}
      <Modal
        visible={showAbout}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAbout(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setShowAbout(false)}
        />
        <View style={styles.aboutSheet}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>About Àbójútó</Text>
            <Pressable
              onPress={() => setShowAbout(false)}
              hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              style={({ pressed }) => [
                styles.closeButton,
                pressed && { opacity: 0.6 },
              ]}
            >
              <Ionicons name="close" size={20} color="#2E6B50" />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            <View style={styles.aboutBrand}>
              <View style={styles.aboutLogoBox}>
                <Image
                  source={require("../../assets/images/icon.png")}
                  style={{ height: 50, width: 50 }}
                />
              </View>
              <Text style={styles.aboutAppName}>Àbójútó</Text>
              <Text style={styles.aboutTagline}>
                Where care is accounted for.
              </Text>
              <View style={styles.versionBadge}>
                <Text style={styles.versionText}>Version 1.0.0</Text>
              </View>
            </View>

            <Text style={styles.aboutSectionTitle}>Our Mission</Text>
            <View style={styles.aboutCard}>
              <Text style={styles.aboutBody}>
                Àbójútó is a healthcare facility management platform built to
                streamline the daily operations of medical institutions across
                Africa. We believe that every patient deserves accountable,
                organized, and compassionate care — and that starts with giving
                healthcare workers the right tools.
              </Text>
            </View>

            <Text style={styles.aboutSectionTitle}>What We Do</Text>
            <View style={styles.aboutCard}>
              {[
                {
                  icon: "people-outline",
                  text: "Manage patients and their medical records securely",
                },
                {
                  icon: "calendar-outline",
                  text: "Schedule and track appointments across departments",
                },
                {
                  icon: "document-text-outline",
                  text: "Maintain organized, accessible medical records",
                },
                {
                  icon: "shield-checkmark-outline",
                  text: "Ensure HIPAA-compliant, end-to-end encrypted data handling",
                },
                {
                  icon: "people-circle-outline",
                  text: "Support role-based access for Doctors, Nurses, Accountants, and Admins",
                },
              ].map((item, index, arr) => (
                <View key={item.text}>
                  <View style={styles.aboutFeatureRow}>
                    <View style={styles.aboutFeatureIcon}>
                      <Ionicons name={item.icon} size={18} color="#2E6B50" />
                    </View>
                    <Text style={styles.aboutFeatureText}>{item.text}</Text>
                  </View>
                  {index < arr.length - 1 && <View style={styles.rowDivider} />}
                </View>
              ))}
            </View>

            <Text style={styles.aboutSectionTitle}>Our Values</Text>
            <View style={styles.valuesRow}>
              {[
                { icon: "heart-outline", label: "Compassion" },
                { icon: "lock-closed-outline", label: "Security" },
                { icon: "stats-chart-outline", label: "Efficiency" },
                { icon: "ribbon-outline", label: "Excellence" },
              ].map((v) => (
                <View key={v.label} style={styles.valueCard}>
                  <Ionicons name={v.icon} size={22} color="#2E6B50" />
                  <Text style={styles.valueLabel}>{v.label}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.aboutSectionTitle}>Built For</Text>
            <View style={styles.aboutCard}>
              <Text style={styles.aboutBody}>
                Àbójútó is designed specifically for healthcare facilities in
                Nigeria and across Africa — addressing the unique challenges of
                patient management, staff coordination, and medical record
                keeping in our healthcare environment.
              </Text>
            </View>

            <View style={styles.aboutFooter}>
              <Text style={styles.aboutFooterText}>
                Made with ❤️ for African Healthcare
              </Text>
              <Text style={styles.aboutFooterSub}>
                © 2026 Àbójútó. All rights reserved.
              </Text>
            </View>
          </ScrollView>
        </View>
      </Modal>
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
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2E6B50",
    marginVertical: 16,
  },
  avatarSection: { alignItems: "center", marginBottom: 24 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2E6B50",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: { fontSize: 28, fontWeight: "bold", color: "white" },
  name: { fontSize: 20, fontWeight: "bold", color: "#333", marginBottom: 6 },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#2E6B5015",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  roleText: { fontSize: 13, fontWeight: "600", color: "#2E6B50" },
  infoCardRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  infoCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoCardLabel: { fontSize: 12, color: "#888" },
  infoCardValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2E6B50",
    marginTop: 4,
    textAlign: "center",
  },
  menu: {
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuLabel: { flex: 1, fontSize: 14, color: "#333" },
  logoutButton: {
    backgroundColor: "#2E6B50",
    borderRadius: 12,
    height: 55,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 30,
  },
  logoutText: { color: "white", fontSize: 16, fontWeight: "bold" },

  // Shared modal styles
  backdrop: { flex: 1, backgroundColor: "#00000055" },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#ddd",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 8,
  },
  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 8,
  },
  sheetTitle: { fontSize: 18, fontWeight: "700", color: "#2E6B50" },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#2E6B5015",
    justifyContent: "center",
    alignItems: "center",
  },

  // Personal Information sheet
  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: "68%",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },

  // About sheet — taller
  aboutSheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: "82%",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },

  sheetAvatarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 20,
  },
  sheetAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2E6B50",
    justifyContent: "center",
    alignItems: "center",
  },
  sheetAvatarText: { fontSize: 20, fontWeight: "bold", color: "white" },
  sheetName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
    marginBottom: 5,
  },
  sheetRoleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#2E6B5015",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  sheetRoleText: { fontSize: 12, fontWeight: "600", color: "#2E6B50" },
  sheetDivider: { height: 1, backgroundColor: "#f0f0f0", marginBottom: 8 },
  rowDivider: { height: 1, backgroundColor: "#f5f5f5", marginLeft: 50 },

  // InfoRow styles
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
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
  infoLabel: { fontSize: 12, color: "#999", marginBottom: 2 },
  infoValue: { fontSize: 15, fontWeight: "600", color: "#333" },

  // About styles
  aboutBrand: { alignItems: "center", paddingVertical: 24, marginBottom: 8 },
  aboutLogoBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderStyle: "solid",
    borderBlockColor: "#2E6B50",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  aboutAppName: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2E6B50",
    marginBottom: 4,
  },
  aboutTagline: { fontSize: 14, color: "#888", marginBottom: 10 },
  versionBadge: {
    backgroundColor: "#2E6B5015",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  versionText: { fontSize: 12, fontWeight: "600", color: "#2E6B50" },
  aboutSectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#888",
    marginBottom: 8,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  aboutCard: {
    backgroundColor: "#F5FAF7",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  aboutBody: { fontSize: 14, color: "#555", lineHeight: 22 },
  aboutFeatureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  aboutFeatureIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#2E6B5012",
    justifyContent: "center",
    alignItems: "center",
  },
  aboutFeatureText: { flex: 1, fontSize: 14, color: "#444", lineHeight: 20 },
  valuesRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  valueCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  valueLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#2E6B50",
    textAlign: "center",
  },
  aboutFooter: { alignItems: "center", paddingVertical: 20, gap: 4 },
  aboutFooterText: { fontSize: 13, color: "#888" },
  aboutFooterSub: { fontSize: 11, color: "#bbb" },
});
