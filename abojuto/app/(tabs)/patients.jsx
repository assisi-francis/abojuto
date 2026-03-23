import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const patients = [
  {
    name: "Amaka Osei",
    age: 45,
    condition: "Hypertension",
    ward: "A1",
    gender: "F",
  },
  {
    name: "Emeka Nwosu",
    age: 32,
    condition: "Diabetes Type 2",
    ward: "B3",
    gender: "M",
  },
  {
    name: "Fatima Bello",
    age: 28,
    condition: "Malaria",
    ward: "C2",
    gender: "F",
  },
  {
    name: "Chidi Okeke",
    age: 55,
    condition: "Asthma",
    ward: "A4",
    gender: "M",
  },
  {
    name: "Ngozi Adeyemi",
    age: 38,
    condition: "Typhoid",
    ward: "B1",
    gender: "F",
  },
  {
    name: "Tunde Fashola",
    age: 61,
    condition: "Cardiac Arrest",
    ward: "ICU",
    gender: "M",
  },
  {
    name: "Aisha Musa",
    age: 22,
    condition: "Anaemia",
    ward: "C1",
    gender: "F",
  },
  {
    name: "Obinna Eze",
    age: 47,
    condition: "Kidney Disease",
    ward: "D2",
    gender: "M",
  },
];

export default function Patients() {
  const [search, setSearch] = useState("");

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.condition.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Patients</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="#888" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or condition..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.list}>
          {filtered.map((patient) => (
            <View key={patient.name} style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{patient.name.charAt(0)}</Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.name}>{patient.name}</Text>
                <Text style={styles.sub}>
                  {patient.condition} • Age {patient.age}
                </Text>
              </View>
              <View style={styles.right}>
                <View style={styles.wardBadge}>
                  <Text style={styles.wardText}>Ward {patient.ward}</Text>
                </View>
                <Text style={styles.gender}>{patient.gender}</Text>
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
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 45,
    gap: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: { flex: 1, fontSize: 14, color: "#333" },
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
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#2E6B5020",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 18, fontWeight: "bold", color: "#2E6B50" },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: "700", color: "#333" },
  sub: { fontSize: 12, color: "#888", marginTop: 2 },
  right: { alignItems: "flex-end", gap: 4 },
  wardBadge: {
    backgroundColor: "#2E6B5015",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  wardText: { fontSize: 11, fontWeight: "600", color: "#2E6B50" },
  gender: { fontSize: 12, color: "#888" },
});
