import { View, Text, StyleSheet } from "react-native";
import { area } from "@/data/area";
import AreaCard from "./AreaCard"
import { Colors } from "@/styles/global";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics"

const AreaSection = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Utforska områden</Text>
      <View style={styles.grid}>
        {area.map((area) => <AreaCard key={area.id} name={area.name} image={area.image} onPress={() => { Haptics.selectionAsync(); router.push(`/${area.id}` as any) }} />)}
      </View>

    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    marginTop: 32
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.burgundyDark,
    marginBottom: 16,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
});


export default AreaSection