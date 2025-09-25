import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Excersice02() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.number}>{count}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.incButton]}
          onPress={() => setCount((c) => c + 1)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.decButton]}
          onPress={() => setCount((c) => c - 1)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // đảm bảo chiếm full height
    padding: 20,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },
  number: {
    fontSize: 64,
    fontWeight: "700",
    marginBottom: 24,
    color: "#111",
  },
  buttonContainer: {
    flexDirection: "row",
    width: "70%", // kiểm soát không gian cho 2 nút
    justifyContent: "space-between",
  },
  button: {
    flex: 1, // mỗi nút chiếm cùng tỉ lệ
    marginHorizontal: 8, // khoảng cách giữa 2 nút
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  incButton: {
    backgroundColor: "#007AFF",
  },
  decButton: {
    backgroundColor: "#ff3b30",
  },
  buttonText: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "700",
  },
});
