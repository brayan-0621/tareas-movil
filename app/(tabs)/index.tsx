import { SafeAreaView, Text, View } from "react-native";
import PerfilUsuario from "../../components/PerfilUsuario";
import { ProfileCard } from "../../components/ProfileCard";

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20, gap: 20 }}>
        {/* 🔹 SECCIÓN 1: TARJETAS */}
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Tarjetas de Perfil
        </Text>

        <ProfileCard
          name="Ana Beltrán"
          age={22}
          photo={require("../../assets/images/img/user1.jpg")}
        />

        <ProfileCard
          name="Luis García"
          age={28}
          photo={require("../../assets/images/img/user2.jpg")}
        />

        {/* 🔹 SECCIÓN 2: PERFIL USUARIO */}
        <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 10 }}>
          Perfil de Usuario
        </Text>

        <PerfilUsuario nombre="Ana Beltrán" edad={22} />
        <PerfilUsuario nombre="Luis García" edad={28} />
      </View>
    </SafeAreaView>
  );
}
