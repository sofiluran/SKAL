import { View, Text, StyleSheet, Image, ImageSourcePropType, Pressable } from "react-native"
import { Colors } from "@/styles/global"
import { useRouter } from "expo-router"
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useFavourites } from "@/context/favouritesContext";
import * as Haptics from "expo-haptics"

type BarCardProps = {
  name: string,
  category: string,
  adress: string,
  beerPrice: number,
  winePrice: number,
  cocktail: number,
  description: string,
  image: ImageSourcePropType | null,
  id: string,
}

const BarCard = ({ name, category, adress, beerPrice, winePrice, cocktail, description, image, id }: BarCardProps) => {
  const { favourites, setFavourites } = useFavourites();
  const isFavourite = favourites.includes(id);
  const router = useRouter();

  return (
    <Pressable style={styles.card} onPress={() => { Haptics.selectionAsync(); router.push(`/bar/${id}`) }}>
      <View style={styles.imageContainer}>
        {image ? (
          <Image source={image} style={styles.image} />
        ) : (
          <Image source={require("../../assets/images/placeholder.jpg")} style={styles.image} />

        )}
        <Pressable style={styles.heart} onPress={() => {
          Haptics.selectionAsync()
          if (isFavourite) {
            setFavourites(favourites.filter((favourite) => favourite !== id))
          } else {
            setFavourites([...favourites, id])
          }
        }}>
          <Ionicons
            name={isFavourite ? "heart" : "heart-outline"}
            size={26}
            color={isFavourite ? Colors.orange : Colors.burgundy}
          />
        </Pressable>
      </View>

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


      <Text style={styles.readMore}>Läs mer →</Text>
    </Pressable>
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
  readMore: {
    color: Colors.burgundy,
    fontWeight: "bold",
    marginTop: 12,
    textAlign: "right",
  },
  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: Colors.background,
    padding: 8,
    borderRadius: 50,
  },
  imageContainer: {
    position: "relative",
  }
})

export default BarCard