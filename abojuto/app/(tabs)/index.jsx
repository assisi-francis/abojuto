import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth } from "../../config/firebase";
import { useAuth } from "../../hooks/useAuth";

const stats = [
  { label: "Patients Today", value: "24", icon: "hospital-user", lib: "fa6" },
  { label: "Appointments", value: "8", icon: "calendar-check", lib: "fa6" },
  { label: "Pending Labs", value: "5", icon: "flask", lib: "fa6" },
  { label: "Alerts", value: "2", icon: "bell", lib: "ion" },
];

const recentPatients = [
  {
    name: "Amaka Osei",
    condition: "Hypertension",
    time: "9:00 AM",
    status: "Seen",
  },
  {
    name: "Emeka Nwosu",
    condition: "Diabetes Type 2",
    time: "10:30 AM",
    status: "Waiting",
  },
  {
    name: "Fatima Bello",
    condition: "Malaria",
    time: "11:00 AM",
    status: "In Progress",
  },
  {
    name: "Chidi Okeke",
    condition: "Asthma",
    time: "12:00 PM",
    status: "Waiting",
  },
];

const statusColor = (status) => {
  switch (status) {
    case "Seen":
      return "#2E6B50";
    case "Waiting":
      return "#FFA500";
    case "In Progress":
      return "#1E90FF";
    default:
      return "#999";
  }
};

const roleIcon = (role) => {
  switch (role) {
    case "Doctor":
      return "user-doctor";
    case "Nurse":
      return "user-nurse";
    case "Account":
      return "money-check-dollar";
    default:
      return "user";
  }
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
};

export default function Home() {
  const { getUserProfile } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (user) {
        const data = await getUserProfile(user.uid);
        setProfile(data);
      }
    };
    fetchProfile();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()} 👋</Text>
            <Text style={styles.name}>
              {profile ? profile.fullName : "Loading..."}
            </Text>
            {profile && (
              <View style={styles.roleBadge}>
                <FontAwesome6
                  name={roleIcon(profile.role)}
                  size={11}
                  color="#2E6B50"
                />
                <Text style={styles.roleText}>{profile.role}</Text>
              </View>
            )}
          </View>
          <View style={styles.notifBadge}>
            <Ionicons name="notifications-outline" size={24} color="#2E6B50" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <Text style={styles.sectionTitle}>Today's Overview</Text>
        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              {stat.lib === "fa6" ? (
                <FontAwesome6 name={stat.icon} size={22} color="#2E6B50" />
              ) : (
                <Ionicons name={stat.icon} size={22} color="#2E6B50" />
              )}
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Recent Patients */}
        <Text style={styles.sectionTitle}>Recent Patients</Text>
        <View style={styles.patientList}>
          {recentPatients.map((patient) => (
            <View key={patient.name} style={styles.patientCard}>
              <View style={styles.patientAvatar}>
                <Text style={styles.avatarText}>{patient.name.charAt(0)}</Text>
              </View>
              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{patient.name}</Text>
                <Text style={styles.patientCondition}>{patient.condition}</Text>
              </View>
              <View style={styles.patientRight}>
                <Text style={styles.patientTime}>{patient.time}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusColor(patient.status) + "20" },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      { color: statusColor(patient.status) },
                    ]}
                  >
                    {patient.status}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5FAF7", paddingHorizontal: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 24,
  },
  greeting: { fontSize: 14, color: "#888" },
  name: { fontSize: 22, fontWeight: "bold", color: "#2E6B50", marginBottom: 4 },
  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#2E6B5015",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  roleText: { fontSize: 11, fontWeight: "600", color: "#2E6B50" },
  notifBadge: { position: "relative" },
  badge: {
    position: "absolute",
    top: -8,
    right: 1,
    backgroundColor: "red",
    borderRadius: 10,
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: { color: "white", fontSize: 9, fontWeight: "bold" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2E6B50",
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    width: "47%",
    alignItems: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: { fontSize: 28, fontWeight: "bold", color: "#2E6B50" },
  statLabel: { fontSize: 12, color: "#888", textAlign: "center" },
  patientList: { gap: 10, marginBottom: 30 },
  patientCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  patientAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#2E6B5020",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 18, fontWeight: "bold", color: "#2E6B50" },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 14, fontWeight: "700", color: "#333" },
  patientCondition: { fontSize: 12, color: "#888", marginTop: 2 },
  patientRight: { alignItems: "flex-end", gap: 4 },
  patientTime: { fontSize: 11, color: "#888" },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: "600" },
});
