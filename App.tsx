import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import TrackingScreen from "./features/tracking/screens/TrackingScreen";
import TripDetail from "./features/tracking/screens/TripDetail";
import LoginPage from "./components/LoginPage/Login";
import { LatLng } from "react-native-maps";

export type RootStackParamList = {
  Login: undefined;
  Tracking: undefined;
  Trips: undefined;
  navigation?: undefined;
  TripDetail: {
    tripId?: string;
    route?: LatLng[];
    distance?: number;
    duration?: number;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  const [user, setUser] = useState<null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        "588431342881-pglhdoi5t6qhaerbd3hpvkn342v2js8d.apps.googleusercontent.com", // from Google Cloud
      offlineAccess: false,
    });
  }, [initializing]);

  if (initializing) return null; // Or a splash screen

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginPage} />
        ) : (
          <>
            <Stack.Screen name="Tracking" component={TrackingScreen} />
            {/* <Stack.Screen name="Trips" component={TripsScreen} /> */}
            <Stack.Screen name="TripDetail" component={TripDetail} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
