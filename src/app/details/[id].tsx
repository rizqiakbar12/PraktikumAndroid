import { Image } from "expo-image";
import { useLocalSearchParams, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const dataCard = require("@/assets/dataCard.json");
type Post = { id: number; sumberGambar: string; judul: string; deskripsi: string; };

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = dataCard.posts.find((post: Post) => post.id === Number(id)) as Post | undefined;
  if (!item) {
    return <View style={styles.notFound}><Text style={styles.notFoundTitle}>Konten tidak ditemukan</Text><Text style={styles.notFoundText}>Data yang kamu cari tidak tersedia.</Text></View>;
  }
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerTitle: "Detail Mobil", headerTransparent: true, headerTintColor: "#FFFFFF" }} />
      <Image style={styles.image} source={item.sumberGambar} contentFit="cover" />
      <View style={styles.bottom}>
        <Text style={styles.eyebrow}>AKBAR • GARAGE</Text>
        <Text style={styles.judul}>{item.judul}</Text>
        <View style={styles.accent} />
        <Text style={styles.keterangan}>{item.deskripsi}</Text>
        <Text style={styles.footer}>AKBAR AUTOMOTIVE COLLECTION</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5FB" },
  image: { width: "100%", height: "58%", backgroundColor: "#DDD4EF" },
  bottom: { flex: 1, marginTop: -24, padding: 24, backgroundColor: "#FFFFFF", borderTopLeftRadius: 25, borderTopRightRadius: 25 },
  eyebrow: { color: "#8A6ACD", fontSize: 9, letterSpacing: 1.3, fontWeight: "900" },
  judul: { color: "#302448", fontSize: 25, fontWeight: "900", marginTop: 12, marginBottom: 13 },
  accent: { width: 42, height: 4, borderRadius: 3, backgroundColor: "#8B6BE0", marginBottom: 17 },
  keterangan: { color: "#756C84", fontSize: 14, lineHeight: 23 },
  footer: { color: "#AAA2B5", fontSize: 8, letterSpacing: 1.2, fontWeight: "800", marginTop: "auto" },
  notFound: { flex: 1, backgroundColor: "#F7F5FB", justifyContent: "center", alignItems: "center", padding: 25 },
  notFoundTitle: { color: "#302448", fontSize: 18, fontWeight: "800" },
  notFoundText: { color: "#8E849D", fontSize: 12, marginTop: 7 },
});
