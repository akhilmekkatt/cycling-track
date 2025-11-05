import { db } from "./firebaseConfig";
import {
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { LatLng } from "react-native-maps";

interface Trip {
  id: string; // UUID or Firebase auto ID
  userId: string; // UID from Firebase Auth user
  date: string; // ISO string
  distance: number; // in km
  duration: number; // in minutes
  route: LatLng[]; // array of GPS points
}

export const saveTrip = async (trip: Trip) => {
  try {
    await setDoc(doc(db, "trips", trip.id), trip);
    console.log("Trip saved successfully!");
  } catch (error) {
    console.error("Error saving trip:", error);
  }
};

export const getTripsForUser = async (userId: string): Promise<Trip[]> => {
  const tripsRef = collection(db, "trips");
  const q = query(tripsRef, where("userId", "==", userId));
  const querySnapshot = await getDocs(q);
  const trips: Trip[] = [];
  querySnapshot.forEach((doc) => {
    trips.push(doc.data() as Trip);
  });
  return trips;
};
