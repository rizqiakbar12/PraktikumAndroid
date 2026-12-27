import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
const profileImage = require("@/assets/images/snappy.png");
export default function Profil() {
  return (
    <View style={styles.profil}>
      <Image style={styles.gambarProfil} source={profileImage} contentFit="cover" />
      <View style={styles.teksContainer}>
        <Text style={styles.teksTebal}>Akbar</Text>
        <Text style={styles.detail}>Pengembang aplikasi</Text>
        <Text style={styles.detail}>Praktikum React Native • 7D</Text>
      </View>
      <View style={styles.badge}><Text style={styles.badgeText}>OWNER</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  gambarProfil: { width: 56, height: 56, borderRadius: 18, marginRight: 13, backgroundColor: "#EDE7FA" },
  profil: { flexDirection: "row", alignItems: "center", padding: 13, minHeight: 82 },
  teksTebal: { fontWeight: "800", fontSize: 14, color: "#302448" },
  detail: { color: "#8E859C", fontSize: 10, marginTop: 3 },
  teksContainer: { justifyContent: "center", flex: 1 },
  badge: { backgroundColor: "#F0EBFA", paddingHorizontal: 9, paddingVertical: 6, borderRadius: 8 },
  badgeText: { color: "#7652D6", fontSize: 8, fontWeight: "900" },
});
