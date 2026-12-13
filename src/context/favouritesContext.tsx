import { createContext, useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type FavouritesContextType = {
  favourites: string[];
  setFavourites: (favourites: string[]) => void;
};

export const FavouritesContext = createContext<FavouritesContextType | null>(null)


const saveFavourites = async (favourites: string[]) => {
  await AsyncStorage.setItem("favourites", JSON.stringify(favourites));
}

const getFavourites = async () => {
  const favourites = await AsyncStorage.getItem("favourites");

  return favourites ? JSON.parse(favourites) : [];
}


export const FavouritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [favourites, setFavourites] = useState<string[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const loadFavourites = async () => {
      const savedFavourites = await getFavourites()
      setFavourites(savedFavourites)
      setIsLoaded(true)
    }

    loadFavourites()
  }, [])

  useEffect(() => {
    if(isLoaded) {
      saveFavourites(favourites)
    }

  }, [favourites, isLoaded])

  return (
    <FavouritesContext.Provider value={{ favourites, setFavourites }}>
      {children}
    </FavouritesContext.Provider>
  )
}

export const useFavourites = () => {
  const context = useContext(FavouritesContext)

  if (!context) {
    throw new Error(("useFavourites must be used within FavouritesProvider"))
  }
  return context
}
