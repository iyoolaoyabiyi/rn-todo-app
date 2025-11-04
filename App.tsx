import "react-native-gesture-handler";
import 'react-native-reanimated';
import "./global.css";
import React from "react";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from '@expo-google-fonts/josefin-sans/useFonts';
import { JosefinSans_400Regular } from '@expo-google-fonts/josefin-sans/400Regular';
import { JosefinSans_700Bold } from '@expo-google-fonts/josefin-sans/700Bold';
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "nativewind";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import MainScreen from "./components/MainScreen";

SplashScreen.preventAutoHideAsync();

const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;

if (!convexUrl) {
  throw new Error(
    "Missing EXPO_PUBLIC_CONVEX_URL environment variable. Make sure it is defined in your .env file."
  );
}

const convex = new ConvexReactClient(convexUrl);

export default function App() {
  const [fontsLoaded] = useFonts({
    JosefinSans_400Regular,
    JosefinSans_700Bold
  });

  const { setColorScheme } = useColorScheme();

  React.useEffect(() => {
    const prepare = async () => {
      const saved = await AsyncStorage.getItem("theme");
      if (saved === "light" || saved === "dark") setColorScheme(saved as any);
      if (fontsLoaded) await SplashScreen.hideAsync();
    };
    prepare();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <ConvexProvider client={convex}>
      <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <SafeAreaView
            className="flex-1 bg-bg-light dark:bg-bg-dark"
            edges={["top", "right", "bottom", "left"]}
          >
            <StatusBar style="light" />
            <MainScreen />
          </SafeAreaView>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </ConvexProvider>
  );
}
