import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateAccount() {
  const router = useRouter();

  const swipeRight = Gesture.Pan()
    .runOnJS(true)
    .onEnd((event) => {
      if (event.translationX > 50) {
        router.back();
      }
    });

  return (
    <GestureDetector gesture={swipeRight}>
      <SafeAreaView style={styles.container}>
        <View>
          <Text style={styles.text}>Welcome Back</Text>
          <Text>Choose your role and sign in to continue</Text>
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
    backgroundColor: "white",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E6B50",
  },
});
