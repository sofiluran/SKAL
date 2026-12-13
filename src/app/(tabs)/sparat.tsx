import { View, Text, StyleSheet, ScrollView } from "react-native"
import { Colors } from "@/styles/global"
import { bars } from "@/data/bars"
import BarCard from "@/components/BarCard"
import { useFavourites } from "@/context/favouritesContext"


const Sparat = () => {
  const { favourites } = useFavourites();
  const savedBars = bars.filter((bar) => favourites.includes(bar.id))

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mina sparade ställen</Text>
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
        <Text>Inga favoriter ännu</Text>
      )}

    </ScrollView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.burgundyDark,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.burgundy,
    marginTop: 8,
  },
})


export default Sparat