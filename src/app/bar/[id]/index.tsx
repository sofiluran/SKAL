import { bars } from "@/data/bars"
import { useLocalSearchParams } from "expo-router"
import BarDetails from "@/components/bar/BarDetails"
import { Text } from "react-native"

const BarPage = () => {
  const { id } = useLocalSearchParams()
  const selectedBar = bars.find((bar) => bar.id === id)

  return (
    <>
      {selectedBar ? (
        <BarDetails
          name={selectedBar.name}
          category={selectedBar.category}
          address={selectedBar.address}
          description={selectedBar.description}
          image={selectedBar.image}
          beerPrice={selectedBar.prices.beer}
          winePrice={selectedBar.prices.wine}
          cocktailPrice={selectedBar.prices.cocktail}
          latitude={selectedBar.coordinates.latitude}
          longitude={selectedBar.coordinates.longitude}
          id={selectedBar.id}
        />

      ) : (
        <Text>Oj, baren hittades inte!</Text>
      )
      }
    </>
  )
}

export default BarPage