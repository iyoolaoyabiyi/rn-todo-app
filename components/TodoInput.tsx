import React from "react";
import { View, TextInput, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export default function TodoInput() {
  const [text, setText] = React.useState("");
  const createTodo = useMutation(api.todos.create);

  const onAdd = () => {
    const val = text.trim();
    if (!val) return;
    createTodo({ text: val });
    setText("");
  };

  return (
    <View className="flex-row items-center bg-raised-light dark:bg-raised-dark px-5 py-4 rounded-md shadow-md">
      <Pressable className="mr-4" accessibilityLabel="disabled-checkbox">
        <Feather name="circle" size={24} color={"#494C6B"} />
      </Pressable>
      <TextInput
        className="flex-1 text-lg text-input-new-light dark:text-input-new-dark placeholder:text-dim dark:placeholder:text-dim-dark"
        style={{ fontFamily: "JosefinSans_400Regular" }}
        placeholder="Create a new todo"
        value={text}
        onChangeText={setText}
        onSubmitEditing={onAdd}
        submitBehavior="blurAndSubmit"
        returnKeyType="done"
      />
    </View>
  );
}
