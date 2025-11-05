import React, { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import LiveStats from "../components/LiveStatus";
import Button from "../../../components/Button/Buttons";
import useTracker from "../hooks/useTracker";
import { LatLng } from "react-native-maps";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";

type TrackingScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "Tracking"
>;

const TrackingScreen: React.FC<TrackingScreenProps> = ({ navigation }) => {
  const [isTracking, setIsTracking] = useState(false);
  const { route, speed, distance } = useTracker(isTracking);

  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (isTracking) {
      setStartTime(Date.now());
    }
  }, [isTracking]);

  const stopRide = () => {
    setIsTracking(false);

    const endedDuration = startTime ? (Date.now() - startTime) / 60000 : 0;

    navigation.navigate("TripDetail", {
      route,
      distance,
      duration: endedDuration,
    });
  };

  return (
    <View style={styles.container}>
      <LiveStats
        speed={speed}
        distance={distance}
        duration={startTime ? (Date.now() - startTime) / 60000 : 0}
      />

      <Button
        text={isTracking ? "Stop Ride" : "Start Ride"}
        onPress={() => {
          if (isTracking) stopRide();
          else setIsTracking(true);
        }}
        color={isTracking ? "#E53935" : "#43A047"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
});

export default TrackingScreen;
