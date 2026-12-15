import { View, Text, Image, StyleSheet, ImageSourcePropType, Pressable } from "react-native"
import { Colors } from "@/styles/global"

type VibeCardProps = {
  name: string,
  image: ImageSourcePropType,
  onPress: () => void,
}

const VibeCard = ({ name, image, onPress }: VibeCardProps) => {
  return (
    <Pressable
      style={styles.container}
      onPress={onPress}>
      <Image source={image} style={styles.image} />
      <View style={styles.overlay} />
      <Text style={styles.title}>{name}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 180,
    borderRadius: 16,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%"
  },
  title: {
    position: "absolute",
    bottom: 16,
    left: 16,
    color: Colors.white,
    fontSize: 26,
    fontWeight: "bold",
  },
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(43, 13, 20, 0.35)",
  },
})

export default VibeCard