import React, { createContext, useEffect, useState } from "react";
import { Stack } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import Navbar from "../components/Navbar";
import { Farm } from "./types/farm";

export const savedContext = createContext<[Farm[], React.Dispatch<React.SetStateAction<Farm[]>>] | null>(null);

export default function RootLayout() {
  const [savedFarms, setSavedFarms] = useState<Farm[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSavedFarms();
  }, []);

  const loadSavedFarms = async () => {
    try {
      const localFarms = await AsyncStorage.getItem("farms");
      if (localFarms) {
        setSavedFarms(JSON.parse(localFarms));
      }
    } catch (error) {
      console.error("Error loading saved farms:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoading) {
      saveFarms();
    }
  }, [savedFarms]);

  const saveFarms = async () => {
    try {
      await AsyncStorage.setItem("farms", JSON.stringify(savedFarms));
    } catch (error) {
      console.error("Error saving farms:", error);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <savedContext.Provider value={[savedFarms, setSavedFarms]}>
      <View style={{ flex: 1 }}>
        <Navbar />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </View>
    </savedContext.Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
});
 

 