import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
    getAuth,
    getReactNativePersistence,
    initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBahy8Tk8K2prYbR0pT2InvxQjQPtunYY4",
  authDomain: "myshazam-ffa49.firebaseapp.com",
  projectId: "myshazam-ffa49",
  storageBucket: "myshazam-ffa49.firebasestorage.app",
  messagingSenderId: "905819240152",
  appId: "1:905819240152:web:4d2c8b8ac047f99c7589ad",
  measurementId: "G-4RJXZ1T8KM",
};

// ✅ Only initialize if no app exists yet
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// ✅ Only initialize auth if no app was previously initialized
export const auth =
  getApps().length === 0
    ? initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage),
      })
    : getAuth(app);

export const db = getFirestore(app);
