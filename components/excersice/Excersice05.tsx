import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { CurrencyInput } from "./CurrencyInput";

export default function Excersice05() {
  const [vnd, setVnd] = useState("");
  const [usd, setUsd] = useState("");
  const rate = 25000;

  const handleVndChange = (text: string) => {
    setVnd(text);
    const num = parseFloat(text);
    if (!isNaN(num)) {
      setUsd((num / rate).toFixed(2).toString());
    } else {
      setUsd("");
    }
  };

  const handleUsdChange = (text: string) => {
    setUsd(text);
    const num = parseFloat(text);
    if (!isNaN(num)) {
      setVnd((num * rate).toFixed(0).toString());
    } else {
      setVnd("");
    }
  };

  return (
    <View style={styles.container}>
      <CurrencyInput label="VND" value={vnd} onChangeText={handleVndChange} />
      <CurrencyInput label="USD" value={usd} onChangeText={handleUsdChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
});
