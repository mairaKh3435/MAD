import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Modal,
  Image,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isPressed, setIsPressed] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false); // ✅ success modal

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = () => {
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (password.trim() === "") {
      setError("Password cannot be empty");
      return;
    }

    setError("");
    setShowSuccessModal(true); // ✅ show modal animation
    setTimeout(() => {
      setShowSuccessModal(false);
      navigation.replace("MainTabs");
    }, 2000);
  };

  return (
    <ImageBackground
      source={{ uri: "https://i.ibb.co/5rXy0xP/galaxy-bg.jpg" }}
      style={styles.background}
      blurRadius={5}
    >
      <LinearGradient colors={["#000428", "#004e92"]} style={styles.overlay}>
        <Animatable.View animation="fadeInUp" duration={1000} style={styles.card}>
          <Text style={styles.title}>Login</Text>

          {/* ✅ Email Input */}
          <TextInput
            placeholder="Email"
            placeholderTextColor="#aaa"
            style={styles.input}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError("");
            }}
          />

          {/* ✅ Password Input */}
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showPassword}
              style={[styles.input, { flex: 1, marginVertical: 0 }]}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setError("");
              }}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Ionicons name={showPassword ? "eye" : "eye-off"} size={22} color="#ffffffff" />
            </TouchableOpacity>
          </View>

          {/* ⚠️ Error Message */}
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* ✅ Login Button */}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          {/* ✅ Google Login Button */}
          <TouchableOpacity style={styles.googleButton}>
            <View style={styles.iconContainer}>
              <Image
                source={require("./assets/google-logo.png")}
                style={styles.googleIcon}
              />
            </View>
            <Text style={styles.googleText}>Login with Google</Text>
          </TouchableOpacity>

          {/* ✅ Signup Link */}
          <TouchableOpacity
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            onPress={() => navigation.navigate("Signup")}
          >
            <Text
              style={[
                styles.link,
                isPressed && { color: "#00e6ff", textDecorationColor: "#00e6ff" },
              ]}
            >
              Don’t have an account?{" "}
              <Text style={styles.signupText}>Sign up</Text>
            </Text>
          </TouchableOpacity>
        </Animatable.View>

        {/* ✅ Success Modal */}
        <Modal transparent visible={showSuccessModal} animationType="fade">
          <View style={styles.successOverlay}>
            <Animatable.View animation="zoomIn" duration={800} style={styles.successBox}>
              <Ionicons name="checkmark-circle" size={60} color="#00ffcc" />
              <Text style={styles.successText}>Login Successful!</Text>
            </Animatable.View>
          </View>
        </Modal>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    width: "85%",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#00ffff",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 15,
  },
  title: {
    fontSize: 30,
    color: "#ffffffff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    color: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginVertical: 8,
    height: 45,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 10,
    marginVertical: 8,
    paddingRight: 10,
  },
  eyeIcon: { paddingHorizontal: 5 },
  errorText: { color: "#ff6b6b", textAlign: "center", marginTop: 5 },
  button: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: { color: "#ffffffff", textAlign: "center", fontWeight: "bold" },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginTop: 15,
    justifyContent: "center",
    elevation: 2,
  },
  iconContainer: {
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 5,
    marginRight: 10,
  },
  googleIcon: { width: 24, height: 24, resizeMode: "contain" },
  googleText: { color: "#000", fontSize: 16, fontWeight: "600" },
  link: { marginTop: 15, color: "#fff", textAlign: "center" },
  signupText: { color: "#00bfff", textDecorationLine: "underline", fontWeight: "bold" },

  // ✅ Success Modal Styling (same as signup)
  successOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  successBox: {
    backgroundColor: "#011627",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    borderColor: "#00ffff",
    borderWidth: 1,
  },
  successText: {
    color: "#00ffff",
    marginTop: 10,
    fontSize: 18,
    fontWeight: "bold",
  },
});
