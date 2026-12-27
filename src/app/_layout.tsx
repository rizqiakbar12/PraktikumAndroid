import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: "#FFFFFF" },
      headerTintColor: "#302448",
      headerTitleStyle: { fontWeight: "800" },
      headerShadowVisible: false,
      contentStyle: { backgroundColor: "#F7F5FB" },
    }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="menu" options={{ headerTitle: "Menu Utama" }} />
      <Stack.Screen name="details/[id]" options={{ headerTitle: "Detail Informasi", headerTransparent: true, headerTintColor: "#FFFFFF" }} />
      <Stack.Screen name="user" options={{ headerTitle: "Manajemen Pengguna" }} />
      <Stack.Screen name="user-form" options={{ headerTitle: "Form Pengguna" }} />
    </Stack>
  );
}
