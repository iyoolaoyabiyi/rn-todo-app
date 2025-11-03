import React from "react";
import { View, Text, ActivityIndicator, Pressable } from "react-native";
import DraggableFlatList, { ScaleDecorator } from "react-native-draggable-flatlist";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import TodoItem from "./TodoItem";

type TodoDoc = { _id: string; text: string; completed: boolean; order?: number };

const FILTERS = ["All", "Active", "Completed"] as const;
type Filter = typeof FILTERS[number];

export default function TodoList() {
  const [filter, setFilter] = React.useState<Filter>("All");
  const todos = useQuery(api.todos.list) as TodoDoc[] | undefined;
  const reorder = useMutation(api.todos.reorder);
  const clearCompleted = useMutation(api.todos.clearCompleted);

  if (!todos) {
    return <ActivityIndicator size="large" color="#3A7CFD" />;
  }

  const filtered = todos.filter(t => filter === "All" ? true : filter === "Active" ? !t.completed : t.completed);
  const itemsLeft = todos.filter(t => !t.completed).length;

  const onDragEnd = ({ data }: { data: TodoDoc[] }) => {
    if (filter !== "All") return; // only allow reorder in All
    reorder({ ids: data.map(d => d._id as any) });
  };

  return (
    <View>
      <View className="bg-raised-light dark:bg-raised-dark rounded-md overflow-hidden shadow-md">
        <DraggableFlatList
          data={filtered}
          keyExtractor={(item) => String(item._id)}
          onDragEnd={onDragEnd}
          renderItem={({ item, drag, isActive }) => (
            <ScaleDecorator>
              <TodoItem todo={item} drag={drag} isActive={isActive} />
            </ScaleDecorator>
          )}
        />

        {/* Footer row (items left + Clear Completed) */}
        <View className="flex-row items-center justify-between px-5 py-4">
          <Text
            className="text-sm text-dim dark:text-dim-dark"
            style={{ fontFamily: "JosefinSans_400Regular" }}
          >
            {itemsLeft} items left
          </Text>
          <Pressable onPress={() => clearCompleted()}>
            <Text
              className="text-sm text-dim dark:text-dim-dark"
              style={{ fontFamily: "JosefinSans_400Regular" }}
            >
              Clear Completed
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Filter bar (mobile) */}
      <View className="flex-row items-center justify-center gap-6 bg-raised-light dark:bg-raised-dark mt-4 p-4 rounded-md">
        {FILTERS.map(f => (
          <Pressable key={f} onPress={() => setFilter(f)}>
            <Text
              className={`text-sm font-bold ${filter === f ? "text-filter-blue" : "text-dim dark:text-dim-dark"}`}
              style={{ fontFamily: filter === f ? "JosefinSans_700Bold" : "JosefinSans_400Regular" }}
            >
              {f}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
