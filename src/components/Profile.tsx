import Ionicons from "@expo/vector-icons/Ionicons";
import { Image, StyleSheet, Text, View } from "react-native";
const Profile = () => {
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <Image
          source={require("../../assets/images/profile.png")}
          style={styles.imagen}
        />
        <View>
          <Text style={styles.nombre}>Sadek Hossen</Text>
          <Text style={styles.correo}>sadekbranding@gmail.com</Text>
        </View>
      </View>
      <View>
        <Ionicons name="notifications" size={24} color="black" />
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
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
