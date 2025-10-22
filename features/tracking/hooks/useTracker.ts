import { useEffect, useState } from "react";
import * as Location from "expo-location";
import haversine from "haversine";
import { LocationSubscription } from "expo-location";

// Define types
interface LatLng {
  latitude: number;
  longitude: number;
}

interface UseTrackerReturn {
  location: LatLng | null;
  route: LatLng[];
  speed: number;
  distance: number;
}

export default function useTracker(isTracking: boolean): UseTrackerReturn {
  const [location, setLocation] = useState<LatLng | null>(null);
  const [route, setRoute] = useState<LatLng[]>([]);
  const [speed, setSpeed] = useState<number>(0);
  const [distance, setDistance] = useState<number>(0);
  const [subscription, setSubscription] = useState<LocationSubscription | null>(
    null
  );

  useEffect(() => {
    if (isTracking) {
      startTracking();
    } else {
      stopTracking();
    }

    return () => {
      stopTracking();
    };
    // Use only isTracking as dependency
  }, [isTracking]);

  const startTracking = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;

    const sub = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Highest,
        distanceInterval: 5,
        timeInterval: 2000,
      },
      (loc) => {
        const { latitude, longitude, speed: gpsSpeed } = loc.coords;
        setLocation({ latitude, longitude });
        setSpeed(gpsSpeed ? parseFloat((gpsSpeed * 3.6).toFixed(1)) : 0); // km/h

        setRoute((prev) => {
          if (prev.length > 0) {
            const last = prev[prev.length - 1];
            const newDist = haversine(
              last,
              { latitude, longitude },
              { unit: "km" }
            );
            setDistance((d) => d + newDist);
          }
          return [...prev, { latitude, longitude }];
        });
      }
    );
    setSubscription(sub);
  };

  const stopTracking = () => {
    if (subscription) {
      subscription.remove();
      setSubscription(null);
    }
  };

  return { location, route, speed, distance };
}
