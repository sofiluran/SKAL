import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/styles/global";

const Map = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Kartan finns tillgänglig i mobilappen.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  text: {
    color: Colors.burgundyDark,
    fontSize: 16,
  },
});

export default Map;