import { Pressable, Share, Text, StyleSheet } from "react-native"
import { Colors } from "@/styles/global"
import * as Haptics from "expo-haptics";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type ShareButtonProps = {
  name: string,
  adress: string,
  description: string,
}

const ShareButton = ({ name, adress, description }: ShareButtonProps) => {
  const shareBar = async () => {
    await Share.share({
      message: `${name}\n${adress}\n${description}`
    })
  }
  return (
    <Pressable style={styles.shareButton} onPress={() => { Haptics.selectionAsync(); shareBar() }}>
      <Text style={styles.shareButtonText}>Dela</Text>
      <Ionicons name="share-outline" size={20} color={Colors.white} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  shareButton: {
    backgroundColor: Colors.burgundy,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 15,
  },
  shareButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
})

export default ShareButton