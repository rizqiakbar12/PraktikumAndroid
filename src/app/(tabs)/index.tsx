import { FlatList, StyleSheet, Text, View } from "react-native";
import Card from "../../../components/Card";

const dataCard = require("@/assets/dataCard.json");

export default function Index() {
  return (
    <View style={styles.container}>
      <FlatList
        data={dataCard.posts}
        keyExtractor={(item: { id: number }) => item.id.toString()}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <View style={styles.topLine}>
                <View>
                  <Text style={styles.kicker}>AKBAR AUTOMOTIVE</Text>
                  <Text style={styles.greeting}>Drive Your Style.</Text>
                </View>
                <View style={styles.edition}>
                  <Text style={styles.editionText}>7D</Text>
                </View>
              </View>
              <Text style={styles.intro}>
                Jelajahi pilihan mobil dengan desain dan karakter yang berbeda.
              </Text>
              <View style={styles.heroBottom}>
                <Text style={styles.heroCaption}>YOUR DRIVE. YOUR STORY.</Text>
                <Text style={styles.heroCount}>05 CARS</Text>
              </View>
            </View>
            <View style={styles.sectionHeading}>
              <View>
                <Text style={styles.sectionTitle}>Koleksi Mobil</Text>
                <Text style={styles.sectionSub}>Temukan kendaraan favoritmu</Text>
              </View>
              <View style={styles.countPill}>
                <Text style={styles.countText}>05 ITEM</Text>
              </View>
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <Card id={item.id} sumberGambar={item.sumberGambar}
            judul={item.judul} deskripsi={item.deskripsi} nomor={index + 1} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1 }} />}
        ListFooterComponent={<Text style={styles.footer}>AKBAR • PRAKTIKUM REACT NATIVE 7D</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F3FA" },
  content: { paddingHorizontal: 17, paddingTop: 15, paddingBottom: 28 },
  hero: {
    backgroundColor: "#281B45", borderRadius: 25, padding: 21,
    marginBottom: 25, overflow: "hidden",
  },
  topLine: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" },
  kicker: { color: "#BBA8E9", fontSize: 9, fontWeight: "900", letterSpacing: 2 },
  greeting: { color: "#FFFFFF", fontSize: 27, fontWeight: "900", marginTop: 10 },
  edition: {
    borderWidth: 1, borderColor: "#76619C", borderRadius: 11,
    paddingHorizontal: 12, paddingVertical: 7,
  },
  editionText: { color: "#E9E0FF", fontWeight: "900", fontSize: 11, letterSpacing: 1 },
  intro: { color: "#D3C8E9", fontSize: 12, lineHeight: 19, marginTop: 12, maxWidth: 270 },
  heroBottom: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    borderTopWidth: 1, borderTopColor: "#493862", marginTop: 20, paddingTop: 14,
  },
  heroCaption: { color: "#B9A5E8", fontSize: 8, letterSpacing: 1.2, fontWeight: "800" },
  heroCount: { color: "#FFFFFF", fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  sectionHeading: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    marginBottom: 13, paddingHorizontal: 2,
  },
  sectionTitle: { color: "#2C2142", fontSize: 19, fontWeight: "900" },
  sectionSub: { color: "#91889F", fontSize: 11, marginTop: 3 },
  countPill: { backgroundColor: "#EAE3F8", borderRadius: 9, paddingHorizontal: 10, paddingVertical: 7 },
  countText: { color: "#7652D6", fontSize: 9, fontWeight: "900", letterSpacing: 0.6 },
  footer: { textAlign: "center", color: "#A49AAF", fontSize: 8, letterSpacing: 1, marginTop: 17, fontWeight: "700" },
});
