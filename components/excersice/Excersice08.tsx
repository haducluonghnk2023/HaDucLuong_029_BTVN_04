import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { ProductItem } from "./ProductItem";

export default function Excersice08() {
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  const products = [
    { id: "1", name: "Áo thun", price: 150000 },
    { id: "2", name: "Quần jean", price: 350000 },
    { id: "3", name: "Giày sneaker", price: 900000 },
  ];

  const handleAddToCart = (product: { id: string; name: string }) => {
    setCart((prevCart) => {
      const newCart = { ...prevCart };
      if (newCart[product.id]) {
        newCart[product.id] += 1;
      } else {
        newCart[product.id] = 1;
      }
      return newCart;
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.cartText}>Số mặt hàng trong giỏ: {totalItems}</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductItem item={item} onAddToCart={handleAddToCart} />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f2f2f2",
  },
  cartText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  list: {
    paddingBottom: 20,
  },
});
