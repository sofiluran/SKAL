import { View, TextInput, StyleSheet } from "react-native"
import { Colors } from "@/styles/global"
import Ionicons from "@react-native-vector-icons/ionicons"

type SearchBarProps = {
  searchBar: string,
  onChange: (value: string) => void,
}

const SearchBar = ({ searchBar, onChange }: SearchBarProps) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color={Colors.darkBrown} />
      <TextInput
        style={styles.input}
        placeholder="Sök efter en bar"
        value={searchBar}
        onChangeText={onChange}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginVertical: 20,
    height: 50,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.darkBrown,
  },
})

export default SearchBar