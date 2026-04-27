import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  Linking,
} from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { savedContext } from "../_layout";
import { Farm } from "../types/farm";

const SavedFarms = () => {
  const context = useContext(savedContext);

  // Check if context is null
  if (!context) {
    throw new Error("savedContext must be used within a Provider");
  }

  const [savedFarms, setSavedFarms] = context;
  const [sort, setSort] = useState<Farm[]>([]);

  // sorting the data
  useEffect(() => {
    const sortData = [...savedFarms].sort((a: Farm, b: Farm) =>
      a.farmerName.localeCompare(b.farmerName),
    );
    setSort(sortData);
  }, [savedFarms]);

  // removing function
  const removeFunc = (itemId: number) => {
    const remaining = savedFarms.filter((item: Farm) => item.id !== itemId);
    setSavedFarms(remaining);
  };

  // removing all farms
  const removeAllFarms = () => {
    Alert.alert(
      "Delete All Farms",
      "All farms will be deleted, are you sure?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setSavedFarms([]);
          },
        },
      ],
    );
  };

  // sharing location
  const farmShare = async (
    url: string,
    name: string,
    num: string,
    address: string,
  ) => {
    try {
      await Share.share({
        message: `Hello 🙏 Welcome to Sneha Farms. This is the ${name} Farm location and Farm Code: ${num}. Farm Address: ${address}. 🏍️ Have Safe Journey.\n\n${url}`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  // open location in maps
  const openLocation = (
    url: string,
    name: string,
    num: string,
    address: string,
  ) => {
    Alert.alert(
      "Navigate to Farm",
      `Note: Verify the Farmer's name, Farm code, and Address before starting. Confirm details with your supervisors and Incharges.\n\nFarmer: ${name}\nCode: ${num}\nAddress: ${address}`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Open Maps",
          onPress: () => Linking.openURL(url),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {savedFarms.length > 0 ? (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.heading}>Saved Farms</Text>
            <TouchableOpacity
              style={styles.deleteAllButton}
              onPress={removeAllFarms}
            >
              <Ionicons name="trash" size={18} color="#dc3545" />
              <Text style={styles.deleteAllText}>Delete all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.farmsList}>
            {sort.map((item: Farm, index: number) => (
              <View key={item.id} style={styles.farmCard}>
                <View style={styles.farmInfo}>
                  <Text style={styles.farmNumber}>{index + 1}.</Text>
                  <View style={styles.farmDetails}>
                    <View style={styles.farmRow}>
                      <Text style={styles.farmLabel}>Farmer Name: </Text>
                      <Text style={styles.farmValue}>{item.farmerName}</Text>
                    </View>
                    <View style={styles.farmRow}>
                      <Text style={styles.farmLabel}>Farm Code: </Text>
                      <Text style={[styles.farmValue, styles.uppercase]}>
                        {item.farmCode}
                      </Text>
                    </View>
                    <View style={styles.farmRow}>
                      <Text style={styles.farmLabel}>Farm Address: </Text>
                      <Text style={styles.farmValue}>{item.address}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.locationButton}
                    onPress={() =>
                      openLocation(
                        item.location,
                        item.farmerName,
                        item.farmCode,
                        item.address,
                      )
                    }
                  >
                    <Ionicons name="location" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Location</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.shareButton}
                    onPress={() =>
                      farmShare(
                        item.location,
                        item.farmerName,
                        item.farmCode,
                        item.address,
                      )
                    }
                  >
                    <Ionicons name="share-social" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Share</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => removeFunc(item.id)}
                  >
                    <Ionicons name="trash" size={24} color="#dc3545" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No Saved Farms</Text>
          <Link href="/" asChild>
            <TouchableOpacity style={styles.homeButton}>
              <Text style={styles.homeButtonText}>Go to Home</Text>
            </TouchableOpacity>
          </Link>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
  deleteAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#dc3545",
  },
  deleteAllText: {
    color: "#dc3545",
    fontSize: 14,
    fontWeight: "600",
  },
  farmsList: {
    paddingHorizontal: 16,
  },
  farmCard: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#6c757d",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  farmInfo: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  farmNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  farmDetails: {
    flex: 1,
  },
  farmRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 4,
  },
  farmLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#dc3545",
  },
  farmValue: {
    fontSize: 15,
    color: "#333",
    textTransform: "capitalize",
    flex: 1,
  },
  uppercase: {
    textTransform: "uppercase",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },
  locationButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
  },
  shareButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#ffc107",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
  },
  deleteButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#dc3545",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 16,
  },
  homeButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  homeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default SavedFarms;
