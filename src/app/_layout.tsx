import { FavouritesProvider } from "@/context/favouritesContext";
import { Stack } from "expo-router";


export default function RootLayout() {
  return (
    <FavouritesProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </FavouritesProvider>
  )
}
