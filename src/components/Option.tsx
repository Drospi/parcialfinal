import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  text?: string;
};

const Option = (props: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <Ionicons name={props.icon} size={24} color="black" />
        <Text>{props.text}</Text>
      </View>
      <Ionicons name="chevron-forward-outline" size={24} color="black" />
    </View>
  );
};

export default Option;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "20%",
    borderRadius: 10,
    backgroundColor: "#ffffffff",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
});
