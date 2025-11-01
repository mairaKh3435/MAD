import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Animatable from "react-native-animatable";

const lessons = [
  { id: 1, title: "Cyber Safety Basics", icon: "shield-checkmark-outline" },
  { id: 2, title: "Recognizing Phishing Attacks", icon: "alert-circle-outline" },
  { id: 3, title: "Creating Strong Passwords", icon: "lock-closed-outline" },
  { id: 4, title: "Safe Social Media Practices", icon: "logo-facebook" },
  { id: 5, title: "Identifying Malware & Viruses", icon: "bug-outline" },
  { id: 6, title: "Data Privacy Awareness", icon: "key-outline" },
  { id: 7, title: "Avoiding Fake Websites", icon: "globe-outline" },
  { id: 8, title: "Wi-Fi Security Tips", icon: "wifi-outline" },
  { id: 9, title: "Safe Online Shopping", icon: "cart-outline" },
  { id: 10, title: "Cyberbullying Awareness", icon: "chatbubbles-outline" },
];

const TrainingLessonScreen = ({ navigation }) => {
  return (
    <LinearGradient colors={["#000428", "#004e92"]} style={styles.container}>
      {/* 🔙 Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate("MainTabs")}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      {/* 🌟 Title */}
      <Animatable.Text animation="fadeInDown" style={styles.title}>
        Training Lessons
      </Animatable.Text>

      {/* 📚 Lesson List */}
      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <Animatable.View animation="fadeInUp" delay={index * 100}>
            <TouchableOpacity
              style={styles.lessonBox}
              onPress={() => navigation.navigate("FlashCard", { lesson: item })}
              activeOpacity={0.8}
            >
              <Ionicons name={item.icon} size={26} color="#00C6FF" style={styles.icon} />
              <Text style={styles.lessonText}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color="#B0C4DE" />
            </TouchableOpacity>
          </Animatable.View>
        )}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    paddingHorizontal: 20,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 8,
    borderRadius: 50,
    zIndex: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#E0FFFF",
    marginBottom: 25,
    letterSpacing: 1,
  },
  lessonBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: "#00C6FF",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  icon: {
    marginRight: 15,
  },
  lessonText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    letterSpacing: 0.5,
  },
});

export default TrainingLessonScreen;
