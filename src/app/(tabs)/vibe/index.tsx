import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Colors } from "@/styles/global";
import VibeCard from "@/components/VibeCard";
import { vibes } from "@/data/vibe";
import { bars } from "@/data/bars";
import { useRouter } from "expo-router";

export default function Vibe() {
  const router = useRouter();

  const handlePress = (value: string) => {
    router.push({
      pathname: "/(tabs)/vibe/[value]",
      params: { value },
    });

  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Vad är du sugen på ikväll?
      </Text>

      <Text style={styles.description}>
        Alla kvällar är olika. Hitta en bar som matchar din vibe.
      </Text>
      <View style={styles.grid}>
        {vibes.map((vibe) => (
          <View style={styles.cardWrapper} key={vibe.id}>
            <VibeCard
              name={vibe.title}
              image={vibe.image}
              onPress={() => handlePress(vibe.value)}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.burgundyDark,
    padding: 24,
    paddingTop: 75,
  },
  title: {
    color: Colors.background,
    fontSize: 44,
    fontWeight: "bold",
    lineHeight: 50,
  },
  description: {
    color: Colors.backgroundSecondary,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 18,
    marginBottom: 35,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  cardWrapper: {
    width: "48%",
  },
});