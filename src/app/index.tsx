import { StyleSheet, View } from "react-native";
import Logout from "../components/Logout";
import NavBar from "../components/NavBar";
import Option from "../components/Option";
import Profile from "../components/Profile";
import SettingsCard from "../components/Settings";
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Profile />

      <SettingsCard />
      <View style={styles.cardContainer}>
        <Option icon="language" text="Language" />
        <Option icon="chatbubbles-outline" text="Feedback" />
        <Option icon="star-outline" text="Rate us" />
        <Option icon="arrow-up-circle" text="New Version" />
      </View>
      <Logout />
      <NavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor:
      "linear-gradient(180deg, #FFF 0%, rgba(239, 239, 255, 0.45) 100%)",
    paddingTop: 50,
    gap: 20,
    height: "100%",
  },
  cardContainer: {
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
    flexWrap: "wrap",
    gap: 20,
    paddingBottom: 20,
  },
});
