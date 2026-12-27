import { Tabs } from "expo-router";
import FontAwesome from "@react-native-vector-icons/fontawesome";

const PURPLE = "#7652D6";
const MUTED = "#9A91AE";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: "#FFFFFF" },
      headerTintColor: "#251B3D",
      headerTitleStyle: { fontWeight: "800" },
      headerShadowVisible: false,
      tabBarActiveTintColor: PURPLE,
      tabBarInactiveTintColor: MUTED,
      tabBarStyle: {
        height: 68, paddingTop: 8, paddingBottom: 9,
        borderTopColor: "#EEEAF5", backgroundColor: "#FFFFFF",
        elevation: 10,
      },
      tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
    }}>
      <Tabs.Screen name="index" options={{
        title: "Beranda", headerTitle: "AKBAR",
        tabBarIcon: ({ color }) => <FontAwesome name="home" color={color} size={19} />
      }} />
      <Tabs.Screen name="users" options={{
        title: "Pengguna", headerTitle: "Direktori Pengguna",
        tabBarIcon: ({ color }) => <FontAwesome name="users" color={color} size={18} />
      }} />
      <Tabs.Screen name="login" options={{
        title: "Masuk", headerTitle: "Akun AKBAR",
        tabBarIcon: ({ color }) => <FontAwesome name="sign-in" color={color} size={18} />
      }} />
      <Tabs.Screen name="about" options={{
        title: "Tentang", headerTitle: "Tentang Aplikasi",
        tabBarIcon: ({ color }) => <FontAwesome name="info-circle" color={color} size={18} />
      }} />
    </Tabs>
  );
}
