import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../../types/types";
// import { RootStackParamList } from "../../types/types";

const OutletScreen = ({ navigation }: { navigation: NavigationProp<RootStackParamList> }) => {
  const handleRegister = () => {
    navigation.navigate("Documents");
  };

  const handleDifferentLogin = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>No outlet found</Text>

      {/* Illustration */}
      <Image
        source={{
          uri: "https://static.vecteezy.com/system/resources/previews/015/131/905/original/flat-cartoon-style-shop-facade-front-view-modern-flat-storefront-or-supermarket-design-png.png",
        }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Title & Description */}
      <Text style={styles.title}>No outlets linked to this account</Text>
      <Text style={styles.subtitle}>
        Please check your login details once again or{"\n"}
        click below to register your outlet.
      </Text>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
          <Text style={styles.registerText}>Register your outlet</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginBtn} onPress={handleDifferentLogin}>
          <Text style={styles.loginText}>Login with a different account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OutletScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
  },
  image: {
    width: 220,
    height: 180,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 30,
  },
  buttonContainer: {
    width: "100%",
  },
  registerBtn: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  registerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  loginBtn: {
    borderWidth: 1,
    borderColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  loginText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
});