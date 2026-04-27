import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
  Linking,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { savedContext } from '../../_layout';
import farmsList from '@/data/farmsList_0';
import { Farm } from '../../types/farm';



const FarmOverview = () => {
  const { id } = useLocalSearchParams();
  const context = useContext(savedContext);
  
  if (!context) {
    throw new Error('savedContext must be used within a Provider');
  }

  const [savedFarms, setSavedFarms] = context;
  const [farm, setFarm] = useState<Farm | null>(null);
  const [farmId, setFarmId] = useState<number[]>([]); // ✅ Changed to number[]

  useEffect(() => {
    // ✅ Convert string to number for comparison
    const farmId = typeof id === 'string' ? parseInt(id) : null;
    if (farmId) {
      const findFarm = farmsList.find((item) => item.id === farmId);
      setFarm(findFarm || null);
    }
  }, [id]);

  // farm details save function
  const saveFarmFunc = () => {
    if (farm) {
      setSavedFarms([...savedFarms, { ...farm }]);
      Alert.alert('Success', 'Farm saved successfully');
    }
  };

  // checking ids in savedFarms
  useEffect(() => {
    const farmIds = savedFarms.map((item: Farm) => item.id);
    setFarmId(farmIds);
  }, [savedFarms]);

  // sharing location
  const farmShare = async () => {
    if (farm) {
      try {
        await Share.share({
          message: `Hello 🙏 Welcome to Sneha Farms. This is the ${farm.farmerName} Farm location and Farm Code: ${farm.farmCode}. Farm Address: ${farm.address}. 🏍️ Have Safe Journey.\n\n${farm.location}`,
        });
      } catch (error) {
        console.log(error);
      }
    }
  };

  // open location in maps
  const openLocation = () => {
    if (farm) {
      Alert.alert(
        'Navigate to Farm',
        `Note: Verify the Farmer's name, Farm code, and Address before starting. Confirm details with your supervisors and Incharges.\n\nFarmer: ${farm.farmerName}\nCode: ${farm.farmCode}\nAddress: ${farm.address}`,
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Open Maps',
            onPress: () => Linking.openURL(farm.location),
          },
        ]
      );
    }
  };

  if (!farm) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading farm details...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Farmer Name: </Text>
            <Text style={styles.value}>{farm.farmerName}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Farm Code: </Text>
            <Text style={[styles.value, styles.uppercase]}>{farm.farmCode}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Farm Address: </Text>
            <Text style={styles.value}>{farm.address}</Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.locationButton}
              onPress={openLocation}
            >
              <Ionicons name="location" size={20} color="#fff" />
              <Text style={styles.buttonText}>Location</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shareButton}
              onPress={farmShare}
            >
              <Ionicons name="share-social" size={20} color="#fff" />
              <Text style={styles.buttonText}>Share</Text>
            </TouchableOpacity>

            {farmId.includes(farm.id) ? (
              <View style={styles.savedButton}>
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.savedButtonText}>Saved</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveFarmFunc}
              >
                <Ionicons name="bookmark-outline" size={20} color="#fff" />
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Go to Saved Farms Link */}
          <TouchableOpacity
            style={styles.savedFarmsLink}
            onPress={() => router.push('/saved')}
          >
            <Text style={styles.linkText}>
              Click here to go to Saved Farms
            </Text>
          </TouchableOpacity>

          {/* Safety Message */}
          <View style={styles.safetyCard}>
            <Ionicons name="bicycle" size={40} color="#007AFF" />
            <Text style={styles.safetyText}>"Ride safe, wear a helmet."</Text>
          </View>
        </View>
      </ScrollView>

    
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 80,
  },
  detailsCard: {
    padding: 16,
    marginTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#dc3545',
  },
  value: {
    fontSize: 18,
    color: '#333',
    textTransform: 'capitalize',
    flex: 1,
  },
  uppercase: {
    textTransform: 'uppercase',
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 20,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffc107',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#28a745',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  savedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#28a745',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  savedButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  savedFarmsLink: {
    marginTop: 24,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 16,
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
  safetyCard: {
    marginTop: 40,
    alignItems: 'center',
    gap: 12,
  },
  safetyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    fontStyle: 'italic',
  }, 
});

export default FarmOverview;