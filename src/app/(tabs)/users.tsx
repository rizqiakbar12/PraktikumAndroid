import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import Card from "../../../components/Card";
import { getUsers } from "../../../api/GetUsers";

export default function Users() {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    let active = true;
    getUsers().then(result => { if (active) setData(result?.data.data ?? []); })
      .catch(error => console.log("Gagal mengambil data pengguna:", error))
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>AKBAR • COMMUNITY</Text>
        <Text style={styles.title}>Pengguna</Text>
        <Text style={styles.subtitle}>Daftar pengguna dari layanan API.</Text>
      </View>
      {isLoading ? <View style={styles.loading}><ActivityIndicator color="#7652D6" /><Text style={styles.loadingText}>Mengambil data pengguna...</Text></View> :
        <FlatList data={data} keyExtractor={item => String(item.id)} contentContainerStyle={styles.list}
          renderItem={({ item }) => <Card id={item.id} sumberGambar={item.avatar} judul={item.first_name} deskripsi={item.last_name} />}
          ListEmptyComponent={<Text style={styles.empty}>Belum ada data untuk ditampilkan.</Text>} />}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5FB" },
  heading: { backgroundColor: "#281B45", padding: 21, paddingBottom: 25, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  eyebrow: { color: "#BFADEB", fontSize: 9, letterSpacing: 1.4, fontWeight: "800" },
  title: { color: "#FFFFFF", fontSize: 25, fontWeight: "900", marginTop: 10 },
  subtitle: { color: "#D4CBE6", fontSize: 11, marginTop: 5 },
  list: { padding: 17 },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { color: "#8E849D", fontSize: 11, marginTop: 10 },
  empty: { textAlign: "center", color: "#8E849D", fontSize: 12, marginTop: 30 },
});
