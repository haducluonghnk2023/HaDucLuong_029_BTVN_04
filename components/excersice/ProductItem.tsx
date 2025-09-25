import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Product {
  id: string;
  name: string;
  price: number;
}

interface PropType {
  item: Product;
  onAddToCart: (item: Product) => void;
}

export function ProductItem({ item, onAddToCart }: PropType) {
  return (
    <View style={styles.productItem}>
      {/* Thông tin sản phẩm (trái) */}
      <View style={styles.info}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price} đ</Text>
      </View>

      {/* Nút thêm (phải) */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => onAddToCart(item)}
      >
        <Text style={styles.addButtonText}>Thêm vào giỏ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  productItem: {
    flexDirection: "row", // nằm ngang
    justifyContent: "space-between", // dàn cách 2 bên
    alignItems: "center", // căn giữa theo trục dọc
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  info: {
    flex: 1, // chiếm không gian còn lại
  },
  productName: {
    fontSize: 18,
    fontWeight: "600",
  },
  productPrice: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  addButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
