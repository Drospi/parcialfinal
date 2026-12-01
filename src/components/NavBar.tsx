import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, View } from "react-native";
const NavBar = () => {
  return (
    <View style={styles.container}>
      <Ionicons name="notifications" size={24} color="black" />
      <Ionicons name="calendar" size={24} color="black" />
      <Ionicons name="person" size={24} color="green" />
    </View>
  );
};

export default NavBar;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginHorizontal: "40%",
    height: "20%",
    borderRadius: 10,
    backgroundColor: "#ffffffff",
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
});
