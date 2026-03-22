import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();

  const swipeLeft = Gesture.Pan()
    .runOnJS(true)
    .onEnd((event) => {
      if (event.translationX < -50) {
        router.push("/onboard");
      }
    });

  return (
    <GestureDetector gesture={swipeLeft}>
      <SafeAreaView style={styles.container}>
        <View style={styles.topTitle}>
          <Image
            source={require("../assets/images/icon.png")}
            style={styles.imageTop}
          />
          <Text style={styles.textTitle}>Àbójútó</Text>
        </View>
        <View>
          <Text style={styles.whereText}>Where care is accounted for.</Text>
          <Text style={styles.accessText}>
            Access your specialized dashboard with ease. Àbójútó provides
            tailored tools for every role in your healthcare facility.
          </Text>
        </View>
        <View>
          <Image
            source={require("../assets/images/screen.jpg")}
            style={{ width: 350, height: 350, resizeMode: "contain" }}
          />
        </View>
        <View style={{ flexDirection: "row", gap: 70, marginTop: 90 }}>
          <View style={{ flexDirection: "row", gap: 5, alignItems: "center" }}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color="#2E6B5099"
            />
            <Text style={styles.footerText}>HIPAA Compliant</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 5, alignItems: "center" }}>
            <Ionicons name="bag-check-outline" size={18} color="#2E6B5099" />
            <Text style={styles.footerText}>End-to-end Encrypted</Text>
          </View>
        </View>
      </SafeAreaView>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "white",
    paddingHorizontal: 30,
  },
  imageTop: {
    width: 40,
    height: 40,
    marginTop: 40,
    borderRadius: 50,
  },
  topTitle: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
    gap: 10,
    alignSelf: "flex-start",
  },
  textTitle: {
    marginTop: 35,
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E6B50",
  },
  whereText: {
    color: "#2E6B50",
    fontSize: 36,
    fontWeight: 700,
    marginBottom: 20,
  },
  accessText: {
    fontSize: 18,
    fontWeight: 400,
    marginBottom: -20,
  },
  footerText: {
    fontSize: 12,
  },
});
