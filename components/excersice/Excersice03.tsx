import React, { useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Excersice03() {
  const [isOn, setIsOn] = useState(false);

  const toggleLight = () => {
    setIsOn(!isOn);
  };

  return (
    <View style={styles.container}>
      <Ionicons
        name={isOn ? "bulb" : "bulb-outline"}
        size={120}
        color={isOn ? "yellow" : "gray"}
        style={styles.icon}
      />

      <Button title={isOn ? "Tắt" : "Bật"} onPress={toggleLight} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  icon: {
    marginBottom: 20,
  },
});
