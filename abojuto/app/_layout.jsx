import { Stack, useRouter, useSegments } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { auth } from "../config/firebase";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const [user, setUser] = useState(undefined); // undefined = still checking

  useEffect(() => {
    // ✅ Listen to Firebase auth state
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
    });
    return unsubscribe; // cleanup listener on unmount
  }, []);

  useEffect(() => {
    if (user === undefined) return; // still loading, do nothing

    const inTabsGroup = segments[0] === "(tabs)";
    const inProtectedRoute = segments.includes("personal-information");

    if (!user && (inTabsGroup || inProtectedRoute)) {
      // ✅ Not logged in but trying to access protected screen → redirect to login
      router.replace("/onboard");
    } else if (user && !inTabsGroup) {
      // ✅ Logged in but on login/signup screen → redirect to tabs
      router.replace("/(tabs)");
    }
  }, [user, segments]);

  // ✅ Show spinner while Firebase checks auth state
  if (user === undefined) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        <ActivityIndicator size="large" color="#2E6B50" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}
