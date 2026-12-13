
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "@/styles/global";

const BarMap = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Kartan visas i mobilappen.
      </Text>
    </View>
  );
};

export default BarMap;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: Colors.burgundyDark,
  },
});
