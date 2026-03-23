import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const records = [
  {
    patient: "Amaka Osei",
    type: "Lab Result",
    date: "Mar 20, 2026",
    icon: "flask",
  },
  {
    patient: "Emeka Nwosu",
    type: "Prescription",
    date: "Mar 19, 2026",
    icon: "file-prescription",
  },
  {
    patient: "Fatima Bello",
    type: "X-Ray Report",
    date: "Mar 18, 2026",
    icon: "x-ray",
  },
  {
    patient: "Chidi Okeke",
    type: "Discharge Summary",
    date: "Mar 17, 2026",
    icon: "file-medical",
  },
  {
    patient: "Ngozi Adeyemi",
    type: "Lab Result",
    date: "Mar 16, 2026",
    icon: "flask",
  },
  {
    patient: "Tunde Fashola",
    type: "ECG Report",
    date: "Mar 15, 2026",
    icon: "heart-pulse",
  },
];

export default function Records() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Medical Records</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {records.map((record, i) => (
            <View key={i} style={styles.card}>
              <View style={styles.iconBox}>
                <FontAwesome6 name={record.icon} size={20} color="#2E6B50" />
              </View>
              <View style={styles.info}>
                <Text style={styles.patient}>{record.patient}</Text>
                <Text style={styles.type}>{record.type}</Text>
              </View>
              <View style={styles.right}>
                <Text style={styles.date}>{record.date}</Text>
                <Ionicons name="chevron-forward" size={16} color="#ccc" />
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
  list: { gap: 10, paddingBottom: 20 },
  card: {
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
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#2E6B5015",
    justifyContent: "center",
    alignItems: "center",
  },
  info: { flex: 1 },
  patient: { fontSize: 14, fontWeight: "700", color: "#333" },
  type: { fontSize: 12, color: "#888", marginTop: 2 },
  right: { alignItems: "flex-end", gap: 4 },
  date: { fontSize: 11, color: "#aaa" },
});
