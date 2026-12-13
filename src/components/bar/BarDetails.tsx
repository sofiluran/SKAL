import { View, Image, StyleSheet, Text, Pressable } from "react-native"
import type { ImageSourcePropType } from "react-native";
import { Colors } from "@/styles/global";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import ShareButton from "../ShareButton";

type BarDetailsProps = {
  name: string,
  category: string,
  address: string,
  description: string,
  image: ImageSourcePropType | null,
  beerPrice: number,
  winePrice: number,
  cocktailPrice: number,
  latitude: number,
  longitude: number,
  id: string,
}

const BarDetails = ({ name, category, address, description, image, beerPrice, winePrice, cocktailPrice, latitude, longitude, id }: BarDetailsProps) => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      {image ? (
        <Image source={image} style={styles.image} />
      ) : (
        <Image source={require("../../../assets/images/placeholder.jpg")} style={styles.image} />
      )}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.address}>{address}</Text>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.prices}>
        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>Öl</Text>
          <Text style={styles.price}>{beerPrice} kr</Text>
        </View>

        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>Vin</Text>
          <Text style={styles.price}>{winePrice} kr</Text>
        </View>

        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>Cocktail</Text>
          <Text style={styles.price}>{cocktailPrice} kr</Text>
        </View>
      </View>
      <Pressable style={styles.mapButton} onPress={() => { Haptics.selectionAsync(); router.push(`/bar/${id}/map`) }}>
        <Text style={styles.mapButtonText}>Visa på karta →</Text>
      </Pressable>
      <ShareButton
        name={name}
        adress={address}
        description={description}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  image: {
    width: "100%",
    height: 280,
    borderRadius: 20,
    marginBottom: 20,
    marginTop: 40,
  },
  name: {
    fontSize: 30,
    fontWeight: "bold",
    color: Colors.burgundyDark,
    marginTop: 8,
    marginBottom: 8,
  },
  category: {
    fontSize: 15,
    color: Colors.orange,
    fontWeight: "bold",
    marginBottom: 6,
  },
  address: {
    fontSize: 14,
    color: Colors.darkBrown,
  },
  description: {
    fontSize: 16,
    lineHeight: 25,
    color: Colors.darkBrown,
    marginTop: 20,
  },
  prices: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 28,
    gap: 10,
  },
  priceBox: {
    flex: 1,
    backgroundColor: Colors.burgundy,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    minHeight: 85,
    justifyContent: "center",
  },
  priceLabel: {
    color: Colors.background,
    fontSize: 14,
    marginBottom: 8,
  },

  price: {
    color: Colors.gold,
    fontSize: 20,
    fontWeight: "bold",
  },
  mapButton: {
    backgroundColor: Colors.orange,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 28,
  },

  mapButtonText: {
    color: Colors.burgundyDark,
    fontSize: 16,
    fontWeight: "bold",
  },


})

export default BarDetails