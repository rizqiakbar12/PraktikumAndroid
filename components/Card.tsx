import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  id: number;
  sumberGambar: string;
  judul: string;
  deskripsi: string;
  nomor?: number;
};

export default function Card({ id, sumberGambar, judul, deskripsi, nomor = 1 }: Props) {
  return (
    <Pressable
      onPress={() => router.push({ pathname: "/details/[id]", params: { id } })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image style={styles.image} source={{ uri: sumberGambar }} contentFit="cover" transition={250} />
      <View style={styles.textWrap}>
        <Text style={styles.eyebrow}>AKBAR GARAGE  •  {String(nomor).padStart(2, "0")}</Text>
        <Text style={styles.title} numberOfLines={1}>{judul}</Text>
        <Text style={styles.description} numberOfLines={2}>{deskripsi}</Text>
      </View>
      <View style={styles.arrow}>
        <Text style={styles.arrowText}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF", padding: 11, borderRadius: 21, marginBottom: 12,
    flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ECE8F2",
    shadowColor: "#39265E", shadowOpacity: 0.06, shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }, elevation: 2,
  },
  pressed: { opacity: 0.88, transform: [{ scale: 0.985 }] },
  image: { width: 88, height: 88, borderRadius: 16, backgroundColor: "#E9E2F7" },
  textWrap: { flex: 1, marginLeft: 13, marginRight: 7 },
  eyebrow: { color: "#8B70CC", fontSize: 8, fontWeight: "900", letterSpacing: 0.9, marginBottom: 6 },
  title: { color: "#2C2142", fontSize: 15, fontWeight: "900" },
  description: { color: "#898197", fontSize: 10, marginTop: 5, lineHeight: 15 },
  arrow: {
    width: 29, height: 29, borderRadius: 10, backgroundColor: "#F0EBFA",
    alignItems: "center", justifyContent: "center",
  },
  arrowText: { color: "#7652D6", fontSize: 23, lineHeight: 25, marginTop: -2 },
});
