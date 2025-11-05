import React, { useState } from "react";
import { View, Text, Button, Image, StyleSheet } from "react-native";
import { GoogleSignin } from "@react-native-google-signin/google-signin";

const GoogleLoginScreen = () => {
  const [user, setUser] = useState<any>(null);

  const signInWithGoogle = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      setUser(userInfo);
      console.log("Google User:", userInfo);
    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  };

  const signOut = async () => {
    try {
      await GoogleSignin.signOut();
      setUser(null);
    } catch (error) {
      console.error("Sign Out Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      {!user ? (
        <>
          <Text style={styles.title}>Welcome</Text>
          <Button title="Sign in with Google" onPress={signInWithGoogle} />
        </>
      ) : (
        <>
          <Image source={{ uri: user.user.photo }} style={styles.image} />
          <Text style={styles.text}>Hello, {user.user.name}</Text>
          <Text style={styles.text}>{user.user.email}</Text>
          <Button title="Sign Out" onPress={signOut} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
  image: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  text: { fontSize: 16, marginBottom: 8 },
});

export default GoogleLoginScreen;
