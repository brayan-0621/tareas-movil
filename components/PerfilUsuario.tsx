import React from "react";
import { PixelRatio, StyleSheet, Text, View } from "react-native";

type Props = {
  nombre: string;
  edad: number;
};

const PerfilUsuario = ({ nombre, edad }: Props) => {
  return (
    <View style={styles.container}>
      {/* Nombre */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Nombre:</Text>
        <Text style={styles.value}>{nombre}</Text>
      </View>

      {/* Edad */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Edad:</Text>
        <Text style={styles.value}>{edad}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row", // ✅ Flexbox
    justifyContent: "space-around",
    alignItems: "center",

    width: "90%", // ✅ porcentaje
    margin: "5%",

    padding: PixelRatio.get() * 5, // ✅ PixelRatio
    borderWidth: 1,
    borderColor: "#4A90E2",
    borderRadius: PixelRatio.get() * 3,

    backgroundColor: "#EAF2FB",
  },

  infoBox: {
    flex: 1,
    alignItems: "center",
  },

  label: {
    fontSize: PixelRatio.get() * 6, // ✅ texto adaptativo
    fontWeight: "bold",
    color: "#333",
  },

  value: {
    fontSize: PixelRatio.get() * 5,
    color: "#555",
  },
});

export default PerfilUsuario;
