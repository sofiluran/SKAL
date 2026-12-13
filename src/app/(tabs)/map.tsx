import { View, Text, StyleSheet, Pressable } from "react-native"
import MapView from "react-native-maps"
import { bars } from "@/data/bars"
import { Marker } from "react-native-maps"
import { useRouter } from "expo-router";
import { useState } from "react";
import { BarType } from "@/types/types";
import { Colors } from "@/styles/global";
import * as Haptics from "expo-haptics"
import { Ionicons } from "@react-native-vector-icons/ionicons";

const Map = () => {
  const router = useRouter();
  const [selectedBar, setSelectedBar] = useState<BarType | null>(null)

  return (
    <View style={styles.container}>
      <MapView style={styles.map}
        initialRegion={{
          latitude: 59.3293,
          longitude: 18.0686,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
        onPress={() => setSelectedBar(null)}
      >
        {bars.map((bar) => (
          <Marker
            key={bar.id}
            onPress={() => {
              Haptics.selectionAsync()
              setSelectedBar(bar)
            }}
            coordinate={{
              latitude: bar.coordinates.latitude,
              longitude: bar.coordinates.longitude,
            }}
            stopPropagation
          >
            <View
              style={[
                selectedBar?.id === bar.id && styles.selectedMarker,
              ]}
            >
              <Ionicons
                name="wine-outline"
                size={25}
                color={Colors.burgundy}
              />
            </View>
          </Marker>

        ))}
      </MapView>

      {selectedBar && (
        <Pressable onPress={() => { Haptics.selectionAsync(); router.push(`/bar/${selectedBar.id}`) }} style={styles.infoCard}>
          <Text style={styles.barName}>{selectedBar.name}</Text>
          <Text style={styles.category}>{selectedBar.category}</Text>
          <Text style={styles.address}>{selectedBar.address}</Text>
          <Text style={styles.readMore}>Läs mer →</Text>
        </Pressable>
      )}

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  map: {
    flex: 1
  },
  infoCard: {
    position: "absolute",
    bottom: 25,
    left: 16,
    right: 16,
    backgroundColor: Colors.burgundyDark,
    padding: 22,
    borderRadius: 22,
    elevation: 5,
  },

  barName: {
    color: Colors.background,
    fontSize: 23,
    fontWeight: "bold",
  },

  category: {
    color: Colors.orange,
    fontSize: 14,
    marginTop: 5,
  },

  address: {
    color: Colors.mutedRose,
    fontSize: 14,
    marginTop: 8,
  },

  readMore: {
    color: Colors.gold,
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 16,
    textAlign: "right",
  },
  selectedMarker: {
    transform: [{ scale: 1.3 }],
  },
})

export default Map 