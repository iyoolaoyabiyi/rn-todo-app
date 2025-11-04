import React from "react";
import { View, Text } from "react-native";
import Screen from "./Screen";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export default function MainScreen() {
  return (
    <Screen>
      <View className="flex-1 gap-4 pb-8">
        <TodoInput />
        <TodoList />
        <Text
          className="text-sm text-dim dark:text-dim-dark text-center mt-8"
          style={{ fontFamily: "JosefinSans_400Regular" }}
        >
          Drag and drop to reorder list
        </Text>
      </View>
    </Screen>
  );
}
