import { View, StyleSheet } from "react-native"
import Profile from "../components/Profile"
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Profile />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: 'linear-gradient(180deg, #FFF 0%, rgba(239, 239, 255, 0.45) 100%)',
    paddingTop: 50,
    gap: 20,
  },
});
