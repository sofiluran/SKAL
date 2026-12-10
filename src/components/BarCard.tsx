import { View, Text, StyleSheet, Image, ImageSourcePropType } from "react-native"
import { Colors } from "@/styles/global"

type BarCardProps = {
  name: string,
  category: string,
  adress: string,
  beerPrice: number,
  winePrice: number,
  cocktail: number,
  description: string,
  image: ImageSourcePropType | null
}

const BarCard = ({ name, category, adress, beerPrice, winePrice, cocktail, description, image }: BarCardProps) => {
  return (
    <View style={styles.card}>
      {image ? (
        <Image source={image} style={styles.image} />
      ) : (
        <Image source={require("../../assets/images/placeholder.jpg")} style={styles.image} />

      )}

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.category}>{category}</Text>
      <Text>{adress}</Text>
      <View style={styles.prices}>
        <View>
          <Text style={styles.priceLabel}>Öl:</Text>
          <Text style={styles.price}>{beerPrice} kr</Text>
        </View>
        <View>
          <Text style={styles.priceLabel}>Vin</Text>
          <Text style={styles.price}>{winePrice} kr</Text>
        </View>
        <View>
          <Text style={styles.priceLabel}>Cocktails</Text>
          <Text style={styles.price}>{cocktail} kr</Text>
        </View>
      </View>
      <Text style={styles.description}>{description}</Text>



    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.burgundyDark,
    marginBottom: 4,
  },
  category: {
    fontSize: 13,
    color: Colors.burgundy,
    marginBottom: 8,
  },
  prices: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.mutedRose,
  },
  priceLabel: {
    fontSize: 12,
    color: Colors.burgundy,
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.burgundyDark,
  },
  description: {
    fontSize: 14,
    color: Colors.darkBrown,
    lineHeight: 20,
    marginTop: 6,
    marginBottom: 8,
  },
  image: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    marginBottom: 12,
    
  },
})

export default BarCard