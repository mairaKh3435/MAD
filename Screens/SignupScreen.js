import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Modal,
  FlatList,
  Alert,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function SignupScreen({ navigation }) {
  const [role, setRole] = useState("student");
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const roles = [
    { label: "Student", value: "student" },
    { label: "Employee", value: "employee" },
    { label: "Organization Owner", value: "organization" },
    { label: "General User", value: "general" },
  ];

  // ✅ Email validation
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // ✅ Signup validation + success modal
  const handleSignup = () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Incomplete Form", "Please fill all the fields.");
      return;
    }
    if (!validateEmail(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Weak Password", "Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Passwords do not match.");
      return;
    }

    // ✅ Success animation modal
    setShowSuccessModal(true);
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
          <Text style={styles.title}>Create Account</Text>

          <TextInput
            placeholder="Name"
            placeholderTextColor="#aaa"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          <TextInput
            placeholder="Email"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          {/* Password Input */}
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              style={[styles.input, { flex: 1, marginVertical: 0 }]}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye" : "eye-off"}
                size={22}
                color="#00ffff"
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
          </View>

          {/* Confirm Password Input */}
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="#aaa"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={[styles.input, { flex: 1, marginVertical: 0 }]}
            />
            <TouchableOpacity
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <Ionicons
                name={showConfirmPassword ? "eye" : "eye-off"}
                size={22}
                color="#00ffff"
                style={{ marginRight: 10 }}
              />
            </TouchableOpacity>
          </View>

          {/* Role Dropdown */}
          <Text style={styles.label}>Select Role</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowModal(true)}
          >
            <Text style={styles.dropdownText}>
              {roles.find((r) => r.value === role)?.label}
            </Text>
          </TouchableOpacity>

          {/* Role Selection Modal */}
          <Modal transparent visible={showModal} animationType="fade">
            <View style={styles.modalOverlay}>
              <View style={styles.modalBox}>
                <FlatList
                  data={roles}
                  keyExtractor={(item) => item.value}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.option,
                        item.value === role && styles.selectedOption,
                      ]}
                      onPress={() => {
                        setRole(item.value);
                        setShowModal(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          item.value === role && styles.selectedOptionText,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
                <TouchableOpacity
                  onPress={() => setShowModal(false)}
                  style={styles.closeButton}
                >
                  <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

          {/* Signup Button */}
          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Already have an account */}
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.link}>Already have an account? Login</Text>
          </TouchableOpacity>
        </Animatable.View>

        {/* ✅ Success Modal */}
        <Modal transparent visible={showSuccessModal} animationType="fade">
          <View style={styles.successOverlay}>
            <Animatable.View
              animation="zoomIn"
              duration={800}
              style={styles.successBox}
            >
              <Ionicons name="checkmark-circle" size={60} color="#00ffcc" />
              <Text style={styles.successText}>Account Created Successfully!</Text>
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
    color: "#00ffff",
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
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 10,
    marginVertical: 8,
  },
  label: {
    color: "#00ffff",
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 5,
  },
  dropdown: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 45,
    justifyContent: "center",
  },
  dropdownText: { color: "#fff" },
  button: {
    backgroundColor: "#00ffff",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#001F3F",
    textAlign: "center",
    fontWeight: "bold",
  },
  link: {
    marginTop: 15,
    color: "#00ffff",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "80%",
    backgroundColor: "#011627",
    borderRadius: 15,
    padding: 20,
    borderColor: "#00ffff",
    borderWidth: 1,
  },
  option: {
    paddingVertical: 12,
    borderBottomColor: "rgba(255,255,255,0.1)",
    borderBottomWidth: 1,
  },
  optionText: { color: "#fff", fontSize: 16 },
  selectedOption: {
    backgroundColor: "rgba(0,255,255,0.2)",
    borderRadius: 10,
  },
  selectedOptionText: {
    color: "#00ffff",
    fontWeight: "bold",
  },
  closeButton: {
    backgroundColor: "#00ffff",
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 10,
  },
  closeText: {
    color: "#001F3F",
    textAlign: "center",
    fontWeight: "bold",
  },

  // ✅ Success Modal Styling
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
