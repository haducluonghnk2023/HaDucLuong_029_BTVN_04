import React from "react";
import { StyleSheet, View, ScrollView, Text } from "react-native";
import { UserInfoCard } from "./UserInfoCard";

export default function Excersice01() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Danh sách người dùng</Text>
      <UserInfoCard
        name="Nguyễn Văn A"
        avatarUrl="https://i.pravatar.cc/150?u=1"
        email="nguyenvana@example.com"
      />
      <UserInfoCard
        name="Trần Thị B"
        avatarUrl="https://i.pravatar.cc/150?u=2"
        email="tranthib@example.com"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center", // căn giữa (nếu muốn)
  },
});
