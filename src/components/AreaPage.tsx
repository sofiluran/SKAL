import { area } from "@/data/area"
import { Text, View, Image, ScrollView, StyleSheet, Pressable, } from "react-native"
import { Colors } from "@/styles/global"
import { bars } from "@/data/bars"
import BarCard from "./BarCard"

type AreaNameProps = {
  areaName: string
}

const AreaPage = ({ areaName }: AreaNameProps) => {
  const selectedArea = area.find((item) => item.id === areaName)
  const areaBars = bars.filter((bar) => bar.area === selectedArea!.name)

  return (
    <View style={styles.container} >
      <View style={styles.hero}>
        {selectedArea && (
          <>
            <Image source={selectedArea.image} style={styles.heroimage} />
            <View style={styles.overlay}>
              <Text style={styles.title}>{selectedArea.name}</Text>
              <Text style={styles.description}>Upptäck barerna {selectedArea.preposition} {selectedArea.name}</Text>
            </View>
          </>
        )}
      </View>
      <ScrollView
        style={{ flex: 1 }
        }>
        {areaBars.map((bar) => (
          <BarCard
            key={bar.id}
            name={bar.name}
            category={bar.category}
            adress={bar.address}
            beerPrice={bar.prices.beer}
            winePrice={bar.prices.wine}
            cocktail={bar.prices.cocktail}
            description={bar.description}
            image={bar.image}
            id={bar.id}
          />
        ))}
      </ScrollView>
    </View>

  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingBottom: 20
  },
  hero: {
    height: 250,
    position: "relative",
    overflow: "hidden",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,

  },
  heroimage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  overlay: {
    justifyContent: "flex-end",
    padding: 24,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(43, 13, 20, 0.45)",
  },
  title: {
    color: Colors.background,
    fontSize: 36,
    fontWeight: "bold",
  },
  description: {
    color: Colors.background,
    fontSize: 16,
    marginTop: 8,
  },
})




export default AreaPage