import { StyleSheet, Text, View } from "react-native";
import Profil from "../../../components/Profil";

export default function About() {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.logo}><Text style={styles.logoText}>A</Text></View>
        <Text style={styles.name}>AKBAR</Text>
        <Text style={styles.caption}>PERSONAL APPLICATION SPACE</Text>
        <Text style={styles.description}>Aplikasi praktikum React Native dengan pengalaman antarmuka yang dirancang ulang.</Text>
      </View>
      <Text style={styles.sectionTitle}>Profil Pengembang</Text>
      <View style={styles.profileCard}><Profil /></View>
      <View style={styles.info}>
        <Text style={styles.infoTitle}>TENTANG APLIKASI</Text>
        <Text style={styles.infoText}>Proyek pembelajaran React Native menggunakan Expo, navigasi, komponen, dan integrasi API.</Text>
        <View style={styles.line} />
        <Text style={styles.version}>VERSION 1.0.0  •  CLASS 7D</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F5FB", padding: 18 },
  hero: { backgroundColor: "#281B45", borderRadius: 24, alignItems: "center", padding: 25, paddingTop: 30 },
  logo: { width: 58, height: 58, borderRadius: 19, backgroundColor: "#9A7BEA", alignItems: "center", justifyContent: "center" },
  logoText: { color: "#FFFFFF", fontSize: 32, fontWeight: "900" },
  name: { color: "#FFFFFF", fontSize: 23, fontWeight: "900", letterSpacing: 3, marginTop: 13 },
  caption: { color: "#C9B9F2", fontSize: 8, letterSpacing: 1.4, marginTop: 4 },
  description: { color: "#D7CDEB", textAlign: "center", fontSize: 12, lineHeight: 19, marginTop: 18 },
  sectionTitle: { color: "#302448", fontSize: 15, fontWeight: "800", marginTop: 24, marginBottom: 10 },
  profileCard: { backgroundColor: "#FFFFFF", borderRadius: 18, borderWidth: 1, borderColor: "#EEEAF5", padding: 5 },
  info: { backgroundColor: "#FFFFFF", padding: 18, borderRadius: 18, marginTop: 14, borderWidth: 1, borderColor: "#EEEAF5" },
  infoTitle: { color: "#7652D6", fontSize: 9, letterSpacing: 1.2, fontWeight: "900" },
  infoText: { color: "#756C84", fontSize: 12, lineHeight: 19, marginTop: 9 },
  line: { height: 1, backgroundColor: "#F0EDF5", marginVertical: 14 },
  version: { color: "#A39AAF", fontSize: 9, fontWeight: "700", letterSpacing: 1 },
});
