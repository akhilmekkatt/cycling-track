import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface ButtonsComponentProps {
  text?: string; // Array of coordinates for the path
  onPress?: any | null; // Current user location or null
  color?: string; // Current user location or null
}

//const StatCard: React.FC<StatCardComponentProps> = ({ label, value, unit }) => (

const Button: React.FC<ButtonsComponentProps> = ({ text, onPress, color }) => (
  <TouchableOpacity
    style={[styles.btn, { backgroundColor: color }]}
    onPress={onPress}
  >
    <Text style={styles.text}>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn: {
    padding: 14,
    borderRadius: 8,
    width: 180,
    alignItems: "center",
    marginVertical: 10,
  },
  text: { color: "#FFF", fontWeight: "bold" },
});

export default Button;
