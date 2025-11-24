import React from "react";
import { View, Text } from "react-native";

export default function ConnectionBar({ isConnected }) {
  return (
    <View
      style={{
        width: "100%",
        padding: 6,
        backgroundColor: isConnected ? "green" : "red",
      }}
    >
      <Text style={{ color: "white", textAlign: "center" }}>
        {isConnected ? "Conexión estable" : "Conexión no estable"}
      </Text>
    </View>
  );
}
