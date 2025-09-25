import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function Excersice07() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const validateField = (field: string) => {
    let errorMsg = "";

    switch (field) {
      case "name":
        if (!form.name.trim()) errorMsg = "Tên không được để trống";
        break;
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!form.email) errorMsg = "Email không được để trống";
        else if (!emailRegex.test(form.email)) errorMsg = "Email không hợp lệ";
        break;
      case "password":
        if (!form.password) errorMsg = "Mật khẩu không được để trống";
        else if (form.password.length < 6)
          errorMsg = "Mật khẩu phải ít nhất 6 ký tự";
        break;
      case "confirmPassword":
        if (!form.confirmPassword) errorMsg = "Vui lòng nhập lại mật khẩu";
        else if (form.confirmPassword !== form.password)
          errorMsg = "Mật khẩu không khớp";
        break;
    }

    setErrors((prev) => ({ ...prev, [field]: errorMsg }));
  };

  const isFormValid = () => {
    return (
      form.name &&
      form.email &&
      form.password &&
      form.confirmPassword &&
      Object.values(errors).every((err) => err === "")
    );
  };

  const handleRegister = () => {
    Alert.alert("Đăng ký thành công");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Đăng ký</Text>

      <TextInput
        style={styles.input}
        placeholder="Tên"
        value={form.name}
        onChangeText={(text) => handleChange("name", text)}
        onBlur={() => validateField("name")}
      />
      {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={form.email}
        onChangeText={(text) => handleChange("email", text)}
        onBlur={() => validateField("email")}
        keyboardType="email-address"
      />
      {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        value={form.password}
        onChangeText={(text) => handleChange("password", text)}
        onBlur={() => validateField("password")}
        secureTextEntry
      />
      {errors.password ? (
        <Text style={styles.error}>{errors.password}</Text>
      ) : null}

      <TextInput
        style={styles.input}
        placeholder="Xác nhận mật khẩu"
        value={form.confirmPassword}
        onChangeText={(text) => handleChange("confirmPassword", text)}
        onBlur={() => validateField("confirmPassword")}
        secureTextEntry
      />
      {errors.confirmPassword ? (
        <Text style={styles.error}>{errors.confirmPassword}</Text>
      ) : null}

      <TouchableOpacity
        style={[styles.button, !isFormValid() && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={!isFormValid()}
      >
        <Text style={styles.buttonText}>Đăng ký</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f9f9f9",
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 32,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  error: {
    color: "red",
    marginBottom: 8,
    fontSize: 14,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  buttonDisabled: {
    backgroundColor: "#aaa",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
