
import { View, Text, StyleSheet, Pressable, Linking, Platform } from "react-native";
import { bars } from "@/data/bars";
import BarMap from "@/components/barMap";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Colors } from "@/styles/global";
import * as Haptics from "expo-haptics";

const BarMapPage = () => {
  const { id } = useLocalSearchParams();
  const selectedBar = bars.find((bar) => bar.id === id);
  const router = useRouter();
  const openInMaps = () => {
    if (!selectedBar) return;

    const { longitude, latitude } = selectedBar.coordinates

    const url = Platform.OS === "ios"
      ? `http://maps.apple.com/?daddr=${latitude},${longitude}`
      : `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`

    Linking.openURL(url);
  }

  return (
    <View style={styles.container}>
      {selectedBar ? (
        <>
          <BarMap
            latitude={selectedBar.coordinates.latitude}
            longitude={selectedBar.coordinates.longitude}
            name={selectedBar.name}
          />

          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Tillbaka</Text>
          </Pressable>

          <View style={styles.infoCard}>
            <Text style={styles.barName}>{selectedBar.name}</Text>
            <Text style={styles.category}>{selectedBar.category}</Text>
            <View style={styles.divider} />
            <Text style={styles.address}>
              📍 {selectedBar.address}
            </Text>
            <View style={styles.prices}>
              <View>
                <Text style={styles.priceLabel}>ÖL</Text>
                <Text style={styles.price}>
                  {selectedBar.prices.beer} kr
                </Text>
              </View>
              <View>
                <Text style={styles.priceLabel}>VIN</Text>
                <Text style={styles.price}>
                  {selectedBar.prices.wine} kr
                </Text>
              </View>
              <View>
                <Text style={styles.priceLabel}>DRINK</Text>
                <Text style={styles.price}>
                  {selectedBar.prices.cocktail} kr
                </Text>
              </View>
            </View>
            <Pressable style={styles.mapsButton} onPress={() => { Haptics.selectionAsync(), openInMaps() }}>
              <Text style={styles.mapsButtonText}>Vägbeskrivning →</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <Text>Oj, något gick fel...</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  backButton: {
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 3,
    backgroundColor: Colors.burgundy,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },

  backButtonText: {
    color: Colors.background,
    fontSize: 15,
    fontWeight: "bold",
  },

  infoCard: {
    position: "absolute",
    bottom: 30,
    left: 16,
    right: 16,
    backgroundColor: Colors.burgundyDark,
    padding: 22,
    borderRadius: 22,
    zIndex: 2,
  },

  infoLabel: {
    color: Colors.orange,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  barName: {
    color: Colors.background,
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 6,
  },

  category: {
    color: Colors.mutedRose,
    fontSize: 14,
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.burgundy,
    marginVertical: 16,
  },

  address: {
    color: Colors.background,
    fontSize: 14,
  },

  prices: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  priceLabel: {
    color: Colors.mutedRose,
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 5,
  },

  price: {
    color: Colors.gold,
    fontSize: 19,
    fontWeight: "bold",
  },
  mapsButton: {
    backgroundColor: Colors.orange,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 24,
    alignItems: "center",
  },

  mapsButtonText: {
    color: Colors.burgundyDark,
    fontSize: 15,
    fontWeight: "bold",
  },
});

export default BarMapPage;
