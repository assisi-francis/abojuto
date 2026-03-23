import Ionicons from "@expo/vector-icons/Ionicons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const today = 2; // 0-indexed, Wed

const appointments = [
  {
    time: "8:00 AM",
    patient: "Amaka Osei",
    type: "Check-up",
    duration: "30 min",
  },
  {
    time: "9:30 AM",
    patient: "Emeka Nwosu",
    type: "Follow-up",
    duration: "20 min",
  },
  {
    time: "11:00 AM",
    patient: "Fatima Bello",
    type: "Consultation",
    duration: "45 min",
  },
  {
    time: "1:00 PM",
    patient: "Chidi Okeke",
    type: "Review",
    duration: "30 min",
  },
  {
    time: "3:30 PM",
    patient: "Ngozi Adeyemi",
    type: "Check-up",
    duration: "30 min",
  },
];

const typeColor = (type) => {
  switch (type) {
    case "Check-up":
      return "#2E6B50";
    case "Follow-up":
      return "#1E90FF";
    case "Consultation":
      return "#FFA500";
    case "Review":
      return "#9B59B6";
    default:
      return "#888";
  }
};

export default function Schedule() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Schedule</Text>

      {/* Day Picker */}
      <View style={styles.dayRow}>
        {days.map((day, i) => (
          <View
            key={day}
            style={[styles.dayItem, i === today && styles.dayActive]}
          >
            <Text style={[styles.dayText, i === today && styles.dayTextActive]}>
              {day}
            </Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Today's Appointments</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {appointments.map((appt) => (
            <View key={appt.time} style={styles.card}>
              <View
                style={[
                  styles.colorBar,
                  { backgroundColor: typeColor(appt.type) },
                ]}
              />
              <View style={styles.cardContent}>
                <View style={styles.cardTop}>
                  <Text style={styles.patientName}>{appt.patient}</Text>
                  <View
                    style={[
                      styles.typeBadge,
                      { backgroundColor: typeColor(appt.type) + "20" },
                    ]}
                  >
                    <Text
                      style={[styles.typeText, { color: typeColor(appt.type) }]}
                    >
                      {appt.type}
                    </Text>
                  </View>
                </View>
                <View style={styles.cardBottom}>
                  <Ionicons name="time-outline" size={13} color="#888" />
                  <Text style={styles.timeText}>
                    {appt.time} • {appt.duration}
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
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2E6B50",
    marginVertical: 16,
  },
  dayRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  dayItem: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  dayActive: { backgroundColor: "#2E6B50" },
  dayText: { fontSize: 12, fontWeight: "600", color: "#888" },
  dayTextActive: { color: "white" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2E6B50",
    marginBottom: 12,
  },
  list: { gap: 10, paddingBottom: 20 },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    flexDirection: "row",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  colorBar: { width: 5 },
  cardContent: { flex: 1, padding: 14 },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  patientName: { fontSize: 14, fontWeight: "700", color: "#333" },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  typeText: { fontSize: 11, fontWeight: "600" },
  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 6,
  },
  timeText: { fontSize: 12, color: "#888" },
});
