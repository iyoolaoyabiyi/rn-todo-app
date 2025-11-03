import React from "react";
import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Header from "./Header";

export default function Screen({ children }: { children: React.ReactNode }) {
  return (
    <View className="flex-1 bg-bg-light dark:bg-bg-dark">
      {/* Top gradient banner */}
      <LinearGradient
        colors={["#5596FF", "#AC2DEB"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ height: 240 }}
      />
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
