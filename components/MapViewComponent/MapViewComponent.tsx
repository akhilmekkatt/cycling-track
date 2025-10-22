import React from "react";
import MapView, { Marker, Polyline, LatLng } from "react-native-maps";
import { StyleSheet, View } from "react-native";

// Define a type for your props
interface MapViewComponentProps {
  route: LatLng[]; // Array of coordinates for the path
  location: LatLng | null; // Current user location or null
}

const MapViewComponent: React.FC<MapViewComponentProps> = ({
  route,
  location,
}) => {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={{
          latitude: location?.latitude || 0,
          longitude: location?.longitude || 0,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        provider="google"
      >
        {location && <Marker coordinate={location} title="Current Location" />}
        {route.length > 0 && (
          <Polyline coordinates={route} strokeWidth={5} strokeColor="#1976D2" />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});

export default MapViewComponent;
