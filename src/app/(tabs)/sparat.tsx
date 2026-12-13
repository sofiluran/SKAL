import { View, Text, StyleSheet, ScrollView } from "react-native"
import { Colors } from "@/styles/global"
import { bars } from "@/data/bars"
import BarCard from "@/components/BarCard"
import { useFavourites } from "@/context/favouritesContext"
import { Ionicons } from "@react-native-vector-icons/ionicons";


const Sparat = () => {
  const { favourites } = useFavourites();
  const savedBars = bars.filter((bar) => favourites.includes(bar.id))

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Favoriter</Text>
      <Text style={styles.subtitle}>
        Dina favoritbarer samlade på ett ställe.
      </Text>


      {savedBars.length > 0 ? (
        savedBars.map((bar) => (
          <BarCard
            key={bar.id}
            id={bar.id}
            name={bar.name}
            category={bar.category}
            adress={bar.address}
            beerPrice={bar.prices.beer}
            winePrice={bar.prices.wine}
            cocktail={bar.prices.cocktail}
            description={bar.description}
            image={bar.image}
          />
        ))
      ) : (
        <Text style={styles.subtitle}>Inga favoriter ännu</Text>
      )}

    </ScrollView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingTop: 65,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: Colors.burgundyDark,
    letterSpacing: -0.5,
    alignSelf: "center"
  },
  subtitle: {
    fontSize: 18,
    color: Colors.burgundy,
    marginTop: 10,
    lineHeight: 23,
    marginBottom: 28,
    alignSelf: "center",
  },
})


export default Sparat