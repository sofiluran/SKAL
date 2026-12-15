import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { bars } from "@/data/bars";
import { vibes } from "@/data/vibe";
import BarCard from "@/components/BarCard";
import { Colors } from "@/styles/global";

const ChosenVibe = () => {
  const { value } = useLocalSearchParams<{ value: string }>()
  const filteredBars = bars.filter((bar) => bar.vibe.includes(value))
  const selectedVibe = vibes.find((vibe) => vibe.value === value)

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {selectedVibe?.title}
      </Text>

      {filteredBars.length > 0 ? (
        filteredBars.map((bar) =>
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
        : (
          <Text>
            Vi hittade inga barer för den här viben ännu.
          </Text>
        )}

    </ScrollView>
  )

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.burgundyDark,
    paddingTop: 75,
  },
  title: {
    color: Colors.background,
    fontSize: 44,
    fontWeight: "bold",
    marginHorizontal: 24,
    marginBottom: 20,
  }
})

export default ChosenVibe