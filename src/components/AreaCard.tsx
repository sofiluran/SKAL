import { View, Text, Image, StyleSheet, Pressable, ImageSourcePropType } from "react-native";
import { Colors } from "@/styles/global";

type AreaCardProps = {
  name: string,
  image: ImageSourcePropType,
  onPress: () => void
}

const AreaCard = ({ name, image, onPress }: AreaCardProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={image} style={styles.image} />

      <View style={styles.label}>
        <Text style={styles.name}>{name}</Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: Colors.burgundy,
  },
  image: {
    width: "100%",
    height: 125,
  },
  label: {
    padding: 12,
    backgroundColor: Colors.burgundy,
  },
  name: {
    color: Colors.background,
    fontSize: 15,
    fontWeight: "bold",
  },
})

export default AreaCard