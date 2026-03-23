import {
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";
import {
    collection,
    doc,
    getDoc,
    getDocs,
    query,
    setDoc,
    where,
} from "firebase/firestore";
import { useState } from "react";
import { auth, db } from "../config/firebase";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (staffId, password, selectedRole) => {
    setLoading(true);
    setError(null);
    try {
      // Look up user by staffId
      const q = query(collection(db, "users"), where("staffId", "==", staffId));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setError("No account found with this Staff ID.");
        return null;
      }

      // ✅ Find doc matching BOTH staffId AND role
      const matchingDoc = snapshot.docs.find(
        (d) => d.data().role === selectedRole,
      );

      if (!matchingDoc) {
        setError("Staff ID does not match the selected role.");
        return null;
      }

      const email = matchingDoc.data().email;

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      return userCredential.user;
    } catch (err) {
      setError(parseError(err.code));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password, profile) => {
    setLoading(true);
    setError(null);
    try {
      // ✅ Check if staffId already exists — no sharing allowed
      const q = query(
        collection(db, "users"),
        where("staffId", "==", profile.staffId),
      );
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        setError(
          "This Staff ID is already registered. Each staff member must have a unique Staff ID.",
        );
        return null;
      }

      // ✅ Check if email already exists
      const emailQuery = query(
        collection(db, "users"),
        where("email", "==", email),
      );
      const emailSnapshot = await getDocs(emailQuery);

      if (!emailSnapshot.empty) {
        setError("This email is already registered.");
        return null;
      }

      // ✅ Create Firebase Auth account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      // ✅ Save full profile to Firestore
      await setDoc(doc(db, "users", user.uid), {
        fullName: profile.fullName,
        staffId: profile.staffId,
        role: profile.role,
        email: email,
        createdAt: new Date().toISOString(),
      });

      return user;
    } catch (err) {
      setError(parseError(err.code));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getUserProfile = async (uid) => {
    try {
      const docSnap = await getDoc(doc(db, "users", uid));
      if (docSnap.exists()) return docSnap.data();
      return null;
    } catch (err) {
      return null;
    }
  };

  const resetPassword = async (staffId) => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, "users"), where("staffId", "==", staffId));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setError("No account found with this Staff ID.");
        return false;
      }

      const email = snapshot.docs[0].data().email;
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      setError(parseError(err.code));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const parseError = (code) => {
    switch (code) {
      case "auth/invalid-email":
        return "Invalid email address.";
      case "auth/user-not-found":
        return "No account found with this Staff ID.";
      case "auth/wrong-password":
        return "Incorrect password.";
      case "auth/invalid-credential":
        return "Incorrect Staff ID or password.";
      case "auth/email-already-in-use":
        return "This email is already registered.";
      case "auth/weak-password":
        return "Password must be at least 6 characters.";
      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";
      case "auth/network-request-failed":
        return "Network error. Please check your connection.";
      default:
        return "Something went wrong. Please try again.";
    }
  };

  return {
    login,
    signup,
    resetPassword,
    logout,
    getUserProfile,
    loading,
    error,
  };
}
