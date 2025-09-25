import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface PropType {
  text: string;
  onDelete: () => void;
}

export const TodoItem = ({ text, onDelete }: PropType) => {
  return (
    <View style={styles.todoItem}>
      <Text style={styles.todoText}>{text}</Text>
      <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
        <Text style={styles.deleteText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  todoText: {
    fontSize: 16,
    flex: 1,
  },
  deleteBtn: {
    marginLeft: 10,
    backgroundColor: "#ff4d4d",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
