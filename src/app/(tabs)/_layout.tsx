import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: "Skål" }} />
      <Tabs.Screen name="map" options={{ title: "Karta" }} />
      <Tabs.Screen name="sparat" options={{ title: "Sparat" }} />


    </Tabs>
  );
}
