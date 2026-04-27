// app/(tabs)/index.tsx
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import farmsList from "@/data/farmsList_0";


const Farms = () => {
  const [farmsData, setFarmsData] = useState(farmsList.slice(0, 20));
  const [data1, setData1] = useState(farmsData);
  const [code, setCode] = useState("");
  const [btn, setBtn] = useState(false);
  const [checkbox, setCheckBox] = useState(false);

  // search input Handle function
  const searchHandle = (text: string) => {
    const replacedQuery = text.replace(/\s{2,}/g, " ");
    setCode(replacedQuery);
  };

  // filter function
  useEffect(() => {
    if (checkbox) {
      if (code) {
        const filtered = farmsList.filter((item) =>
          item.farmerName.toLowerCase().includes(code.toLowerCase())
        );
        setData1(filtered);
      } else {
        setData1(farmsList.slice(0, 20));
      }
    } else {
      if (code) {
        const filtered = farmsList.filter((item) =>
          item.farmCode.toLowerCase().includes(code.toLowerCase())
        );
        setData1(filtered);
      } else {
        setData1(farmsList.slice(0, 20));
      }
    }
  }, [code, checkbox]);

  // pagination section
  const showmore = () => {
    setData1(farmsList.slice(0, data1.length + 20));
  };

  useEffect(() => {
    if (data1.length === farmsList.length) {
      setBtn(true);
    } else {
      setBtn(false);
    }
  }, [data1]);

  const showless = () => {
    if (data1.length < 20) {
      setBtn(false);
    } else {
      setData1(farmsList.slice(0, data1.length - 20));
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search Card */}
        <View style={styles.searchCard}>
          <Text style={styles.searchLabel}>
            {checkbox ? "Enter Farmer Name" : "Enter Farm Code"}
          </Text>

          <View style={styles.searchInputContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search for farm"
              value={code}
              onChangeText={searchHandle}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <Ionicons
              name="search"
              size={20}
              color="#666"
              style={styles.searchIcon}
            />
          </View>

          {/* Checkbox */}
          <Pressable
            style={styles.checkboxContainer}
            onPress={() => setCheckBox(!checkbox)}
          >
            <View style={styles.checkbox}>
              {checkbox && (
                <Ionicons name="checkmark" size={16} color="#007AFF" />
              )}
            </View>
            <Text style={styles.checkboxLabel}>
              Search with farmer {checkbox ? "code" : "name"}
            </Text>
          </Pressable>
        </View>

        {/* Farms List */}
        <View style={styles.farmsContainer}>
          {data1.length > 0 && (
            <Text style={styles.heading}>All Branches Farms</Text>
          )}

          {data1.length > 0 ? (
            <>
              {data1.map((item, index) => (
                <Link
                  key={item.id}
                  href={`/farm/${item.id}`}
                  asChild
                >
                  <Pressable style={styles.farmCard}>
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
                        <Text style={styles.farmLabel}>Address: </Text>
                        <Text style={styles.farmValue}>{item.address}</Text>
                      </View>
                    </View>
                  </Pressable>
                </Link>
              ))}

              {/* Pagination Buttons */}
              {!code && (
                <View style={styles.paginationContainer}>
                  {btn ? (
                    <TouchableOpacity
                      style={[styles.paginationButton, styles.showLessButton]}
                      onPress={showless}
                    >
                      <Text style={styles.paginationButtonText}>
                        Show less
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={[styles.paginationButton, styles.showMoreButton]}
                      onPress={showmore}
                    >
                      <Text style={styles.paginationButtonText}>
                        Show more
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </>
          ) : (
            <View style={styles.noFarmContainer}>
              <Text style={styles.noFarmText}>No Farm Found</Text>
            </View>
          )}
        </View>
      </ScrollView>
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
  searchCard: {
    backgroundColor: "#4CAF50",
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  searchLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
    marginBottom: 10,
  },
  searchInputContainer: {
    position: "relative",
    width: "100%",
    maxWidth: 305,
  },
  searchInput: {
    width: "100%",
    height: 45,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 40,
    fontSize: 16,
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    top: 12,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  checkboxLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#fff",
  },
  farmsContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
    color: "#333",
  },
  farmCard: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#007AFF",
    borderRadius: 8,
    padding: 12,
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
  paginationContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  paginationButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    minWidth: 120,
  },
  showMoreButton: {
    backgroundColor: "#007AFF",
  },
  showLessButton: {
    backgroundColor: "#28a745",
  },
  paginationButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  noFarmContainer: {
    minHeight: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  noFarmText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#dc3545",
  },
});

export default Farms;