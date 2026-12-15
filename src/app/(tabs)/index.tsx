import { View, Text, StyleSheet, Pressable, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../styles/global";
import AreaSection from "@/components/AreaSection";
import * as Haptics from "expo-haptics"
import { useState } from "react";
import { bars } from "@/data/bars";
import SearchBar from "@/components/SearchBar";

export default function Index() {
  const router = useRouter();
  const [searchBar, setSearchBar] = useState("")
  const filteredBars = bars.filter((bar) => bar.name.toLowerCase().includes(searchBar.toLowerCase()))

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      <Text style={styles.logo}>SKÅL.</Text>
      <View style={styles.hero}>
        <Text style={styles.title}>
          Hitta din nästa favoritbar.
        </Text>
        <Text style={styles.description}>
          Upptäck nya ställen, jämför priser och hitta rätt stämning.
        </Text>
        <Pressable
          style={styles.button}
          onPress={() => { Haptics.selectionAsync(); router.push("/map") }}
        >
          <Text style={styles.buttonText}>
            Utforska kartan →
          </Text>
        </Pressable>
      </View>
      <SearchBar searchBar={searchBar} onChange={setSearchBar} />
      {searchBar.length > 0 && (
        <View style={styles.searchResults}>
          {filteredBars.map((bar) => (
            <Pressable
              key={bar.id}
              style={styles.searchResult}
              onPress={() => { Haptics.selectionAsync(), setSearchBar(""), router.push(`/bar/${bar.id}`) }}>
              <View>
                <Text style={styles.resultName}>{bar.name}</Text>
                <Text style={styles.resultCategory}>{bar.category}</Text>
              </View>
              <Text style={styles.resultArrow}>→</Text>
            </Pressable>
          ))}
        </View>
      )}
      <AreaSection />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
    paddingTop: 65,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.burgundyDark,
    marginBottom: 28,
    letterSpacing: 2,
    textAlign: "center",
  },
  hero: {
    backgroundColor: Colors.burgundyDark,
    borderRadius: 24,
    padding: 24,
    gap: 18,
  },
  eyebrow: {
    color: Colors.gold,
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  title: {
    color: Colors.background,
    fontSize: 36,
    fontWeight: "bold",
    lineHeight: 43,
  },
  description: {
    color: Colors.backgroundSecondary,
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    backgroundColor: Colors.orange,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.burgundyDark,
    fontSize: 15,
    fontWeight: "bold",
  },
  searchBar: {
    color: Colors.darkBrown,
    fontSize: 16
  },
  searchResults: {
    gap: 8,
    marginTop: 4,
  },
  searchResult: {
    backgroundColor: Colors.backgroundSecondary,
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  resultName: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.burgundyDark,
  },
  resultCategory: {
    fontSize: 13,
    color: Colors.burgundy,
    marginTop: 4,
  },
  resultArrow: {
    fontSize: 22,
    color: Colors.burgundy,
  },

});
