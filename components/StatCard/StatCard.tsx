import React from "react";
import { View, Text, StyleSheet } from "react-native";

// Define a type for your props
interface StatCardComponentProps {
  label?: string; // Array of coordinates for the path
  value?: number | string; // Current user location or null
  unit?: string; // Current user location or null
}

const StatCard: React.FC<StatCardComponentProps> = ({ label, value, unit }) => (
  <View style={styles.card}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
    <Text style={styles.unit}>{unit}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F5F5F5",
    alignItems: "flex-start",
    justifyContent: "center",
    borderRadius: 8,
    padding: 16,
    margin: 6,

    width: 110,
  },
  label: { fontSize: 14, color: "#777" },
  unit: { fontSize: 14, color: "#000" },
  value: { fontSize: 35, fontWeight: "bold", color: "#000" },
});

export default StatCard;
