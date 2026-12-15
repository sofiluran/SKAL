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
    height: 135,
  },
  label: {
    paddingVertical: 14,
    paddingHorizontal: 8,
    backgroundColor: Colors.burgundy,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 40,

  },
  name: {
    color: Colors.background,
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.3,
  },
})

export default AreaCard