import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import MapViewComponent from "../../../components/MapViewComponent/MapViewComponent";
import useTracker from "../hooks/useTracker";
import LiveStats from "../components/LiveStatus";
import Button from "../../../components/Button/Buttons";

const TrackingScreen: React.FC = () => {
  const [isTracking, setIsTracking] = useState<boolean>(false);
  const { location, route, speed, distance } = useTracker(isTracking);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (isTracking) {
      setStartTime(Date.now());
    } else {
      setStartTime(null);
    }
  }, [isTracking]);

  const duration = startTime ? (Date.now() - startTime) / 60000 : 0; // duration in minutes

  return (
    <View style={styles.container}>
      <MapViewComponent location={location} route={route} />
      <LiveStats speed={speed} distance={distance} duration={duration} />
      <Button
        text={isTracking ? "Stop Ride" : "Start Ride"}
        onPress={() => setIsTracking(!isTracking)}
        color={isTracking ? "#E53935" : "#43A047"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
});

export default TrackingScreen;
