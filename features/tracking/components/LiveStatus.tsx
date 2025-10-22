import React from "react";
import { View, StyleSheet } from "react-native";
import StatCard from "../../../components/StatCard/StatCard";

// Define prop types
interface LiveStatsProps {
  speed: number;
  distance: number;
  duration: number;
}

const LiveStats: React.FC<LiveStatsProps> = ({ speed, distance, duration }) => (
  <View style={styles.container}>
    <StatCard label="Speed" value={speed} unit="km/h" />
    <StatCard label="Distance" value={distance.toFixed(2)} unit="km" />
    <StatCard label="Time" value={duration.toFixed(1)} unit="min" />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    backgroundColor: "#FFF",
    paddingVertical: 10,
  },
});

export default LiveStats;
