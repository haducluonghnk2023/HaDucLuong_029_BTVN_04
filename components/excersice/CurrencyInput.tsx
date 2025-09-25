import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface PropType {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
}

export const CurrencyInput = ({ label, value, onChangeText }: PropType) => {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={value}
        onChangeText={onChangeText}
        placeholder={`Nhập số tiền ${label}`}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
});
