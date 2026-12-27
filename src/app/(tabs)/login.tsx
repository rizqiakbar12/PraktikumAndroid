import { router } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Login } from "../../../api/Login";
import { setToken } from "../../../api/Token";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@kampus.ac.id");
  const [password, setPassword] = useState("password123");
  const [isLoading, setIsLoading] = useState(false);
  const handleLogin = () => {
    if (!email || !password) return Alert.alert("Data belum lengkap", "Isi email dan password terlebih dahulu.");
    setIsLoading(true);
    Login({ email: email.toLowerCase(), password })
      .then(result => {
        if (result.data.status) { setToken(result.data.token); router.replace("/menu"); }
        else Alert.alert("Login gagal", "Email atau password salah");
      })
      .catch(error => {
        if (error.response?.status == 401 || error.response?.status == 422) Alert.alert("Login gagal", "Email atau password salah");
        else Alert.alert("Login gagal", "Terjadi masalah saat menghubungi server");
      })
      .finally(() => setIsLoading(false));
  };
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.top}>
        <View style={styles.logo}><Text style={styles.logoText}>A</Text></View>
        <Text style={styles.brand}>AKBAR</Text>
        <Text style={styles.tagline}>A SIMPLE SPACE TO GET THINGS DONE</Text>
      </View>
      <View style={styles.panel}>
        <Text style={styles.heading}>Selamat datang</Text>
        <Text style={styles.subheading}>Masuk untuk melanjutkan aktivitasmu.</Text>
        <Text style={styles.label}>EMAIL</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType="email-address"
          autoCapitalize="none" placeholder="nama@email.com" placeholderTextColor="#A9A2B5" style={styles.input} />
        <Text style={styles.label}>PASSWORD</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry
          placeholder="Masukkan password" placeholderTextColor="#A9A2B5" style={styles.input} />
        <Pressable style={({ pressed }) => [styles.button, pressed && { opacity: 0.85 }]}
          onPress={handleLogin} disabled={isLoading}>
          <Text style={styles.buttonText}>{isLoading ? "Memproses..." : "Masuk ke Akun  →"}</Text>
        </Pressable>
        <Text style={styles.note}>Akun praktikum • AKBAR 7D</Text>
      </View>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5FB", padding: 22, justifyContent: "center" },
  top: { alignItems: "center", marginBottom: 28 },
  logo: { width: 68, height: 68, borderRadius: 23, backgroundColor: "#7652D6", alignItems: "center", justifyContent: "center", marginBottom: 12, shadowColor: "#7652D6", shadowOpacity: 0.25, shadowRadius: 12, elevation: 7 },
  logoText: { color: "#FFFFFF", fontSize: 37, fontWeight: "900" },
  brand: { color: "#2B2041", fontSize: 24, fontWeight: "900", letterSpacing: 4 },
  tagline: { color: "#988EAA", fontSize: 8, letterSpacing: 1.5, marginTop: 5 },
  panel: { backgroundColor: "#FFFFFF", padding: 23, borderRadius: 25, borderWidth: 1, borderColor: "#EEEAF5", shadowColor: "#352052", shadowOpacity: 0.06, shadowRadius: 18, elevation: 3 },
  heading: { color: "#2B2041", fontSize: 24, fontWeight: "800" },
  subheading: { color: "#8D849B", fontSize: 12, marginTop: 6, marginBottom: 25 },
  label: { color: "#625577", fontSize: 9, fontWeight: "800", letterSpacing: 1.2, marginBottom: 8, marginTop: 4 },
  input: { backgroundColor: "#F8F6FC", borderWidth: 1, borderColor: "#EAE5F3", borderRadius: 13, paddingHorizontal: 15, paddingVertical: 13, fontSize: 14, color: "#2B2041", marginBottom: 17 },
  button: { backgroundColor: "#7652D6", borderRadius: 14, paddingVertical: 15, alignItems: "center", marginTop: 4 },
  buttonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" },
  note: { textAlign: "center", color: "#A49AAF", fontSize: 10, marginTop: 18 },
});
