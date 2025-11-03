import { View, Text, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Header() {
  const { colorScheme, setColorScheme } = useColorScheme();

  const toggleTheme = async () => {
    const next = colorScheme === "light" ? "dark" : "light";
    setColorScheme(next as any);
    await AsyncStorage.setItem("theme", next);
  };

  return (
    <View className="flex-row items-center justify-between mb-10">
      <Text
        className="text-[40px] font-bold tracking-[15px] text-white"
        style={{ fontFamily: "JosefinSans_700Bold" }}
      >
        TODO
      </Text>
      <Pressable onPress={toggleTheme} hitSlop={10}>
        {colorScheme === "light" ? (
          <Feather name="moon" size={26} color="#FFF" />
        ) : (
          <Feather name="sun" size={26} color="#FFF" />
        )}
      </Pressable>
    </View>
  );
}
