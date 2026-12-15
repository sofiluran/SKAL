import { Tabs } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";

import { Colors } from "@/styles/global";
import * as Haptics from 'expo-haptics';

export default function TabsLayout() {
  return (
    <Tabs
      screenListeners={{ tabPress: () => { Haptics.selectionAsync() } }}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: Colors.burgundyDark,
          borderTopWidth: 0,
          height: 85,
          paddingTop: 12,
          paddingBottom: 20,
        },
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.mutedRose,
      }}>
      <Tabs.Screen
        name="index"
        options={{

          title: "Skål",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="wine-outline"
              size={size}
              color={color}
            />
          ),

        }} />
      <Tabs.Screen
        name="map"
        options={{
          title: " karta",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "map" : "map-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="vibe"
        options={{
          title: "Vibe",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "sparkles" : "sparkles-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />


      <Tabs.Screen
        name="sparat"
        options={{

          title: "Sparat",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "heart" : "heart-outline"}
              color={color}
              size={size}
            />
          ),
        }} />
    </Tabs>
  );
}
