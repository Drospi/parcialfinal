import { StyleSheet, Text, View } from "react-native";
const Logout = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Logout</Text>
    </View>
  );
};

export default Logout;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EB4646",
  },
  text: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});
