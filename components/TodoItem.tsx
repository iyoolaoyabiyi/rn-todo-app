import React from "react";
import { View, TextInput, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

type TodoDoc = {
  _id: string;
  text: string;
  completed: boolean;
};

export default function TodoItem({ todo, drag, isActive }: { todo: TodoDoc; drag: () => void; isActive: boolean; }) {
  const [text, setText] = React.useState(todo.text);
  const editText = useMutation(api.todos.editText);
  const toggle = useMutation(api.todos.toggle);
  const remove = useMutation(api.todos.remove);

  React.useEffect(() => setText(todo.text), [todo.text]);

  const saveIfChanged = () => {
    if (text !== todo.text) {
      editText({ todoId: todo._id as any, newText: text });
    }
  };

  return (
    <Pressable onLongPress={drag} disabled={isActive} className="flex-row items-center px-5 py-4">
      {/* Checkbox */}
      <Pressable onPress={() => toggle({ todoId: todo._id as any })} className="mr-3" hitSlop={10}>
        {todo.completed ? (
          <LinearGradient colors={["#55DDFF", "#C058F3"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={{ width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center" }}>
            <Feather name="check" size={16} color="#FFF" />
          </LinearGradient>
        ) : (
          <Feather name="circle" size={24} color={"#494C6B"} />
        )}
      </Pressable>

      {/* Text */}
      <TextInput
        value={text}
        onChangeText={setText}
        onBlur={saveIfChanged}
        editable
        className={`flex-1 text-[18px] ${todo.completed ? "line-through text-input-edit-light dark:text-dimmer-dark" : "text-dimmer dark:text-input-edit-dark"}`}
        style={{ fontFamily: "JosefinSans_400Regular" }}
      />

      {/* Delete */}
      <Pressable onPress={() => remove({ todoId: todo._id as any })} hitSlop={8}>
        <Feather name="x" size={20} color="#494C6B" />
      </Pressable>
    </Pressable>
  );
}
