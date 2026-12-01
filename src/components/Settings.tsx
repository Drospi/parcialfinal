import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";
const SettingsCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <Ionicons name="person-circle-outline" size={64} color="black" />
        <View>
          <Text style={styles.nombre}>Account Settings</Text>
        </View>
      </View>
      <View>
        <Ionicons name="create-outline" size={24} color="black" />
      </View>
    </View>
  );
};

export default SettingsCard;

const styles = StyleSheet.create({
  container: {
    marginTop: 100,
    width: "80%",
    marginHorizontal: "20%",
    height: "20%",
    borderRadius: 10,
    backgroundColor: "#ffffffff",
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  nombre: {
    fontSize: 20,
  },
  correo: {
    fontSize: 15,
    color: "#a3a3a3",
  },
  cardContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  imagen: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
});
