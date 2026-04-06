import React from "react";
import {
  Image,
  PixelRatio,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

type Props = {
  name: string;
  age: number;
  photo: any;
};
const scale = (size: number, width: number) =>
  PixelRatio.roundToNearestPixel((width / 375) * size);

export const ProfileCard = ({ name, age, photo }: Props) => {
  const { width } = useWindowDimensions();

  const nameSize = scale(18, width);
  const ageSize = scale(14, width);

  return (
    <View style={styles.card}>
      {/* IZQUIERDA (30%) */}
      <View style={styles.left}>
        <Image
          source={photo}
          style={styles.avatar}
          resizeMode="cover"
          accessibilityLabel={`Foto de ${name}`}
        />
      </View>

      {/* DERECHA (70%) */}
      <View style={styles.right}>
        <Text style={[styles.name, { fontSize: nameSize }]} numberOfLines={1}>
          {name}
        </Text>

        <Text style={[styles.age, { fontSize: ageSize }]}>Edad: {age}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 14,
    alignItems: "center",
    overflow: "hidden",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  left: {
    flex: 3,
    paddingRight: 12,
    maxWidth: 120,
    aspectRatio: 1,
    overflow: "hidden",
  },
  right: {
    flex: 7,
    justifyContent: "center",
  },

  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
    backgroundColor: "#eee",
  },

  name: {
    fontWeight: "700",
    marginBottom: 4,
  },

  age: {
    color: "#555",
  },
});
