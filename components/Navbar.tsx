import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Share,
  Platform, // Import Platform
  StatusBar, // Import StatusBar
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const Navbar = () => {
  const shareApp = async () => {
    try {
      await Share.share({
        message: "Hello, Welcome to Sneha Farms! ...",
        url: "https://snehafarms.netlify.app/",
      });
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    // We apply the android-specific padding here
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.navbar}>
        <View style={styles.navbarContent}>
          <View style={styles.brandContainer}>
            <Text style={styles.brandText}>SNEHA FARMS</Text>
          </View>

          <TouchableOpacity style={styles.shareButton} onPress={shareApp}>
            <Ionicons name="share-social" size={22} color="#007bff" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#0f1017",
    // Fix: Add top padding only on Android to clear the status bar
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  navbar: {
    backgroundColor: "#f8f9fa",
  },
  navbarContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    height: 56, 
  },
  brandContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  brandText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#dc3545",
  },
  shareButton: {
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#007bff",
  },
});

export default Navbar;