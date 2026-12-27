import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { DeleteUser } from "../../api/DeleteUser";
import { GetUsersNew } from "../../api/GetUsersNew";
import { PesanError } from "../../api/PesanError";
type User = { id: number; nama: string; email: string; };

export default function UserPage() {
  const [data, setData] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const ambilData = useCallback(() => {
    setIsLoading(true);
    GetUsersNew().then(result => { setData(result.data.data); setPesanError(""); })
      .catch(error => setPesanError(PesanError(error))).finally(() => setIsLoading(false));
  }, []);
  useFocusEffect(ambilData);
  const handleUbah = (user: User) => router.push({ pathname: "/user-form", params: { id: user.id, nama: user.nama, email: user.email } });
  const handleHapus = (user: User) => Alert.alert("Hapus user", `Yakin ingin menghapus ${user.nama}?`, [
    { text: "Batal", style: "cancel" },
    { text: "Hapus", style: "destructive", onPress: () => DeleteUser(user.id).then(ambilData).catch(error => Alert.alert("Gagal menghapus", PesanError(error))) },
  ]);
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>AKBAR • DATA MANAGEMENT</Text>
        <Text style={styles.title}>Daftar Pengguna</Text>
        <Text style={styles.subtitle}>Kelola informasi pengguna aplikasi.</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.countRow}><Text style={styles.countLabel}>DATA PENGGUNA</Text><Text style={styles.count}>{data.length} akun</Text></View>
        <Pressable style={styles.buttonTambah} onPress={() => router.push("/user-form")}>
          <Text style={styles.buttonTambahText}>＋  Tambah Pengguna</Text>
        </Pressable>
        {isLoading ? <View style={styles.center}><ActivityIndicator color="#7652D6" /><Text style={styles.helper}>Memuat data...</Text></View> :
          pesanError ? <View style={styles.empty}><Text style={styles.errorTitle}>Data belum dapat dimuat</Text><Text style={styles.helper}>{pesanError}</Text><Pressable onPress={ambilData} style={styles.retry}><Text style={styles.retryText}>Coba lagi</Text></Pressable></View> :
          <FlatList data={data} keyExtractor={item => item.id.toString()} contentContainerStyle={{ paddingBottom: 24 }}
            renderItem={({ item }) => (
              <View style={styles.panel}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{(item.nama || "U").charAt(0).toUpperCase()}</Text></View>
                <View style={styles.userInfo}><Text style={styles.nama}>{item.nama}</Text><Text style={styles.email}>{item.email}</Text><Text style={styles.id}>ID PENGGUNA · {item.id}</Text></View>
                <View style={styles.aksi}>
                  <Pressable style={styles.buttonUbah} onPress={() => handleUbah(item)}><Text style={styles.editText}>Ubah</Text></Pressable>
                  <Pressable style={styles.buttonHapus} onPress={() => handleHapus(item)}><Text style={styles.deleteText}>Hapus</Text></Pressable>
                </View>
              </View>
            )}
            ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyTitle}>Belum ada pengguna</Text><Text style={styles.helper}>Tambahkan pengguna untuk mulai mengelola data.</Text></View>}
          />}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5FB" },
  header: { backgroundColor: "#281B45", padding: 22, paddingBottom: 27, borderBottomLeftRadius: 25, borderBottomRightRadius: 25 },
  eyebrow: { color: "#BFADEB", fontSize: 9, fontWeight: "800", letterSpacing: 1.4 },
  title: { color: "#FFFFFF", fontSize: 25, fontWeight: "900", marginTop: 12 },
  subtitle: { color: "#D4CBE6", fontSize: 11, marginTop: 5 },
  body: { flex: 1, paddingHorizontal: 17, paddingTop: 19 },
  countRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 13 },
  countLabel: { color: "#8E849D", fontSize: 9, fontWeight: "900", letterSpacing: 1.2 },
  count: { color: "#7652D6", fontSize: 11, fontWeight: "800" },
  buttonTambah: { backgroundColor: "#7652D6", borderRadius: 13, paddingVertical: 13, alignItems: "center", marginBottom: 16 },
  buttonTambahText: { color: "#FFFFFF", fontWeight: "800", fontSize: 12 },
  panel: { backgroundColor: "#FFFFFF", borderRadius: 17, borderWidth: 1, borderColor: "#EEEAF5", padding: 13, marginBottom: 10, flexDirection: "row", alignItems: "center" },
  avatar: { width: 43, height: 43, borderRadius: 14, backgroundColor: "#EEE8FA", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#7652D6", fontSize: 18, fontWeight: "900" },
  userInfo: { flex: 1, marginLeft: 11 },
  nama: { color: "#302448", fontSize: 13, fontWeight: "800" },
  email: { color: "#8F879B", fontSize: 10, marginTop: 3 },
  id: { color: "#B0A8BB", fontSize: 8, marginTop: 4, letterSpacing: 0.7 },
  aksi: { flexDirection: "row", gap: 5, marginLeft: 5 },
  buttonUbah: { backgroundColor: "#F0EBFA", paddingHorizontal: 9, paddingVertical: 8, borderRadius: 9 },
  editText: { color: "#7652D6", fontSize: 9, fontWeight: "800" },
  buttonHapus: { backgroundColor: "#FCEFF2", paddingHorizontal: 9, paddingVertical: 8, borderRadius: 9 },
  deleteText: { color: "#C34D69", fontSize: 9, fontWeight: "800" },
  center: { padding: 30, alignItems: "center" },
  helper: { color: "#948BA1", fontSize: 11, marginTop: 8, textAlign: "center" },
  empty: { padding: 25, alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 16, marginTop: 8 },
  emptyTitle: { color: "#302448", fontWeight: "800", fontSize: 14 },
  errorTitle: { color: "#C34D69", fontWeight: "800", fontSize: 14 },
  retry: { backgroundColor: "#7652D6", paddingHorizontal: 20, paddingVertical: 9, borderRadius: 10, marginTop: 12 },
  retryText: { color: "#FFFFFF", fontWeight: "800", fontSize: 11 },
});
