import { router } from "expo-router";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { setToken } from "../../api/Token";

const items = [
  { title: "Program Studi", subtitle: "Informasi program studi", symbol: "▦", key: "prodi" },
  { title: "Manajemen User", subtitle: "Kelola data pengguna", symbol: "♙", key: "user" },
  { title: "Layanan", subtitle: "Menu layanan aplikasi", symbol: "✦", key: "kosong" },
];
export default function MenuUtama() {
  const handleBelumTersedia = (nama: string) => Alert.alert(nama, "Halaman ini belum tersedia");
  const handleLogout = () => { setToken(""); router.replace("/login"); };
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>AKBAR • CONTROL CENTER</Text>
        <Text style={styles.title}>Menu Utama</Text>
        <Text style={styles.subtitle}>Pilih fitur yang ingin kamu buka.</Text>
        <View style={styles.orb}><Text style={styles.orbText}>A</Text></View>
      </View>
      <Text style={styles.section}>FITUR APLIKASI</Text>
      {items.map(item => (
        <Pressable key={item.key} style={({ pressed }) => [styles.item, pressed && { opacity: 0.8 }]}
          onPress={() => item.key === "user" ? router.push("/user") : handleBelumTersedia(item.title)}>
          <View style={styles.symbol}><Text style={styles.symbolText}>{item.symbol}</Text></View>
          <View style={styles.itemText}><Text style={styles.itemTitle}>{item.title}</Text><Text style={styles.itemSubtitle}>{item.subtitle}</Text></View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      ))}
      <Pressable style={styles.logout} onPress={handleLogout}>
        <Text style={styles.logoutText}>Keluar dari Akun</Text>
      </Pressable>
      <Text style={styles.footer}>AKBAR APP  •  VERSION 1.0.0</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5FB", padding: 18 },
  hero: { backgroundColor: "#281B45", borderRadius: 24, padding: 22, marginBottom: 25, overflow: "hidden" },
  eyebrow: { color: "#BFADEB", fontSize: 9, fontWeight: "800", letterSpacing: 1.5 },
  title: { color: "#FFFFFF", fontSize: 27, fontWeight: "900", marginTop: 15 },
  subtitle: { color: "#D2C7E7", fontSize: 12, marginTop: 5 },
  orb: { position: "absolute", right: 20, bottom: -20, width: 105, height: 105, borderRadius: 36, backgroundColor: "#7652D6", alignItems: "center", justifyContent: "center", transform: [{ rotate: "18deg" }] },
  orbText: { color: "#FFFFFF", fontSize: 48, fontWeight: "900", transform: [{ rotate: "-18deg" }] },
  section: { color: "#9B91AA", fontSize: 9, fontWeight: "900", letterSpacing: 1.5, marginBottom: 12 },
  item: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", padding: 14, borderRadius: 17, marginBottom: 11, borderWidth: 1, borderColor: "#EEEAF5" },
  symbol: { width: 44, height: 44, borderRadius: 14, backgroundColor: "#F0EBFA", alignItems: "center", justifyContent: "center" },
  symbolText: { color: "#7652D6", fontSize: 23, fontWeight: "700" },
  itemText: { flex: 1, marginLeft: 13 },
  itemTitle: { color: "#302448", fontSize: 14, fontWeight: "800" },
  itemSubtitle: { color: "#9A91A7", fontSize: 10, marginTop: 4 },
  chevron: { color: "#7652D6", fontSize: 25, marginRight: 5 },
  logout: { backgroundColor: "#FCEFF2", borderRadius: 14, padding: 14, alignItems: "center", marginTop: 13 },
  logoutText: { color: "#C34D69", fontWeight: "800", fontSize: 12 },
  footer: { color: "#AAA2B5", textAlign: "center", fontSize: 8, letterSpacing: 1.2, marginTop: 22 },
});
