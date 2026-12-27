import { router, Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AddUser } from "../../api/AddUser";
import { PesanError } from "../../api/PesanError";
import { UpdateUser } from "../../api/UpdateUser";

export default function UserForm() {
  const params = useLocalSearchParams<{ id?: string; nama?: string; email?: string }>();
  const isUbah = !!params.id;
  const [nama, setNama] = useState(params.nama ?? "");
  const [email, setEmail] = useState(params.email ?? "");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleSimpan = () => {
    if (!nama.trim() || !email.trim()) return Alert.alert("Data belum lengkap", "Isi nama dan email.");
    if (!isUbah && !password) return Alert.alert("Data belum lengkap", "Isi password.");
    const data = { nama: nama.trim(), email: email.trim().toLowerCase(), password };
    setIsLoading(true);
    const request = isUbah ? UpdateUser(Number(params.id), data) : AddUser(data);
    request.then(() => router.back()).catch(error => Alert.alert("Gagal menyimpan", PesanError(error))).finally(() => setIsLoading(false));
  };
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerTitle: isUbah ? "Ubah Pengguna" : "Tambah Pengguna", headerStyle: { backgroundColor: "#FFFFFF" }, headerTintColor: "#302448" }} />
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>AKBAR • USER MANAGEMENT</Text>
        <Text style={styles.title}>{isUbah ? "Perbarui Data" : "Pengguna Baru"}</Text>
        <Text style={styles.subtitle}>{isUbah ? "Sesuaikan informasi akun pengguna." : "Lengkapi informasi untuk menambahkan pengguna."}</Text>
      </View>
      <View style={styles.form}>
        <Text style={styles.label}>NAMA LENGKAP</Text>
        <TextInput value={nama} onChangeText={setNama} placeholder="Masukkan nama lengkap" placeholderTextColor="#AAA2B5" style={styles.input} />
        <Text style={styles.label}>ALAMAT EMAIL</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"
          placeholder="nama@email.com" placeholderTextColor="#AAA2B5" style={styles.input} />
        <Text style={styles.label}>PASSWORD</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry
          placeholder={isUbah ? "Kosongkan jika tidak diganti" : "Minimal 8 karakter"} placeholderTextColor="#AAA2B5" style={styles.input} />
        <Text style={styles.helper}>Pastikan informasi yang dimasukkan sudah benar.</Text>
        <Pressable style={({ pressed }) => [styles.button, pressed && { opacity: 0.85 }]} onPress={handleSimpan} disabled={isLoading}>
          <Text style={styles.buttonText}>{isLoading ? "Menyimpan..." : "Simpan Data  →"}</Text>
        </Pressable>
        <Pressable style={styles.cancel} onPress={() => router.back()}><Text style={styles.cancelText}>Batal</Text></Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5FB" },
  hero: { backgroundColor: "#281B45", padding: 22, paddingBottom: 28, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  eyebrow: { color: "#BFADEB", fontSize: 9, fontWeight: "800", letterSpacing: 1.3 },
  title: { color: "#FFFFFF", fontSize: 25, fontWeight: "900", marginTop: 13 },
  subtitle: { color: "#D4CBE6", fontSize: 11, marginTop: 5 },
  form: { margin: 18, backgroundColor: "#FFFFFF", borderRadius: 21, padding: 19, borderWidth: 1, borderColor: "#EEEAF5" },
  label: { color: "#655779", fontSize: 9, fontWeight: "900", letterSpacing: 1.1, marginBottom: 8, marginTop: 5 },
  input: { backgroundColor: "#F8F6FC", borderWidth: 1, borderColor: "#EAE5F3", borderRadius: 12, paddingHorizontal: 13, paddingVertical: 12, fontSize: 13, color: "#302448", marginBottom: 15 },
  helper: { color: "#A39AAF", fontSize: 10, marginBottom: 15 },
  button: { backgroundColor: "#7652D6", borderRadius: 13, paddingVertical: 14, alignItems: "center" },
  buttonText: { color: "#FFFFFF", fontSize: 12, fontWeight: "900" },
  cancel: { alignItems: "center", padding: 12, marginTop: 5 },
  cancelText: { color: "#8E849D", fontSize: 11, fontWeight: "700" },
});
