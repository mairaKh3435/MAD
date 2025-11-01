import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const flashcardsData = {
  1: [
    { front: "What is Cyber Safety?", back: "Protecting yourself online from scams, viruses, and threats." },
    { front: "Why is Cyber Safety important?", back: "It helps protect your identity and personal information." },
    { front: "Main Rule", back: "Never share passwords or personal details online." },
  ],
  2: [
    { front: "What is Phishing?", back: "A fake email or message trying to steal personal info." },
    { front: "How to Spot Phishing?", back: "Check sender address & look for grammar mistakes." },
    { front: "Stay Safe", back: "Never click unknown links or attachments." },
  ],
  3: [
    { front: "Strong Password Tip", back: "Use at least 12 characters with symbols and numbers." },
    { front: "Avoid Reuse", back: "Never use the same password on multiple sites." },
    { front: "Use a Manager", back: "Password managers can help store passwords safely." },
  ],
};

const FlashCardScreen = ({ route, navigation }) => {
  const { lesson } = route.params;
  const flashcards = flashcardsData[lesson.id] || [];
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const handleNext = () => {
    setFlipped(false);
    if (index < flashcards.length - 1) setIndex(index + 1);
    else navigation.navigate("Quiz", { lesson });
  };

  return (
    <LinearGradient colors={["#141E30", "#243B55"]} style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>{lesson.title}</Text>

      <TouchableOpacity onPress={() => setFlipped(!flipped)}>
        <Animatable.View
          animation="flipInY"
          duration={600}
          style={styles.card}
          key={flipped ? "back" : "front"}
        >
          <Text style={styles.cardText}>
            {flipped ? flashcards[index].back : flashcards[index].front}
          </Text>
        </Animatable.View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <LinearGradient colors={["#00C6FF", "#0072FF"]} style={styles.nextGradient}>
          <Text style={styles.nextText}>
            {index === flashcards.length - 1 ? "Start Quiz" : "Next Card"}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
    alignItems: "center",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 8,
    borderRadius: 50,
  },
  title: {
    fontSize: 24,
    color: "white",
    fontWeight: "700",
    marginBottom: 40,
  },
  card: {
    width: width * 0.85,
    height: 250,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    shadowColor: "#00C6FF",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  cardText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
    lineHeight: 26,
  },
  nextButton: {
    marginTop: 50,
  },
  nextGradient: {
    paddingVertical: 12,
    paddingHorizontal: 60,
    borderRadius: 30,
  },
  nextText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default FlashCardScreen;
