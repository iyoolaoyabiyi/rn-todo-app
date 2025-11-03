import React from "react";
import { View, ImageBackground, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Header from "./Header";

export default function Screen({ children }: { children: React.ReactNode }) {
  const bannerImage = require("../assets/bg.png");

  return (
    <View className="flex-1 bg-bg-light dark:bg-bg-dark">
      {/* Top banner image with gradient overlay */}
      <ImageBackground
        source={bannerImage}
        resizeMode="cover"
        style={{ height: 240, width: "100%" }}
      >
        <LinearGradient
          colors={["rgba(85, 150, 255, 0.82)", "rgba(172, 45, 235, 0.82)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
      </ImageBackground>
      {/* Content container overlays the gradient */}
      <View className="px-6 -mt-28">
        <Header />
        <View className="w-full max-w-[540px]">
          {children}
        </View>
      </View>
    </View>
  );
}
