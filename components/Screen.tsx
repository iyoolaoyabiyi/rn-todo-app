import React from "react";
import { View, ImageBackground, StyleSheet, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Header from "./Header";

export default function Screen({ children }: { children: React.ReactNode }) {
  const bannerImage = require("../assets/bg.png");
  const { width } = useWindowDimensions();

  const bannerHeight =
    width >= 1024 ? 360 : width >= 768 ? 320 : width >= 480 ? 280 : 240;
  const overlap = Math.min(bannerHeight * 0.55, 160);
  const basePadding = width >= 768 ? 32 : 24;

  return (
    <View className="flex-1 bg-bg-light dark:bg-bg-dark">
      {/* Top banner image with gradient overlay */}
      <ImageBackground
        source={bannerImage}
        resizeMode="cover"
        style={{ height: bannerHeight, width: "100%" }}
      >
        <LinearGradient
          colors={["rgba(85, 150, 255, 0.82)", "rgba(172, 45, 235, 0.82)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
      </ImageBackground>
      {/* Content container overlays the gradient */}
      <View
        style={{
          flex: 1,
          paddingHorizontal: basePadding,
          marginTop: -overlap,
          alignItems: "center"
        }}
      >
        <View style={{ width: "100%", maxWidth: 560, flex: 1, minHeight: 0 }}>
          <Header />
          <View style={{ width: "100%", flex: 1, minHeight: 0 }}>
            {children}
          </View>
        </View>
      </View>
    </View>
  );
}
