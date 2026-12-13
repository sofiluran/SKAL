import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVOURITES_KEY = "favourites";

export const saveFavourites = async (favourites: string[]) => {
  await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites))
};

export const getFavourites = async () => {
  const favourites = await AsyncStorage.getItem(FAVOURITES_KEY)

  return favourites ? JSON.parse(favourites) : []
}