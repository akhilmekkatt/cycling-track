import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { LatLng } from "react-native-maps";
import MapViewComponent from "../../../components/MapViewComponent/MapViewComponent";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App"; // Adjust path as needed

type TripDetailProps = NativeStackScreenProps<RootStackParamList, "TripDetail">;

const TripDetail: React.FC<TripDetailProps> = ({ route, navigation }) => {
  const { route: tripRoute = [], distance = 0, duration = 0 } = route.params;

  const avgSpeed = duration > 0 ? distance / (duration / 60) : 0;

  // Optional runtime guard to avoid empty route errors
  if (tripRoute.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No trip data available.</Text>
      </View>
    );
  }
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Trip Details</Text>

      <View style={styles.stats}>
        <Text style={styles.statLabel}>Distance:</Text>
        <Text style={styles.statValue}>{distance.toFixed(2)} km</Text>
      </View>

      <View style={styles.stats}>
        <Text style={styles.statLabel}>Duration:</Text>
        <Text style={styles.statValue}>{duration.toFixed(1)} min</Text>
      </View>

      <View style={styles.stats}>
        <Text style={styles.statLabel}>Average Speed:</Text>
        <Text style={styles.statValue}>{avgSpeed.toFixed(1)} km/h</Text>
      </View>

      <View style={styles.mapContainer}>
        <MapViewComponent
          location={tripRoute[tripRoute.length - 1]}
          route={tripRoute}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#FFF",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 18,
    color: "#555",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
  },
  mapContainer: {
    height: 300,
    marginTop: 20,
  },
});

export default TripDetail;
