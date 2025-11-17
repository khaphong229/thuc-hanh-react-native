import LessonLayout from "@/components/lesson-layout";
import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Lesson4Screen() {
  const [todos, setTodos] = useState<string[]>([]);
  const [task, setTask] = useState<string>("");

  const handleAddTask = () => {
    if (task.trim() === "") {
      Alert.alert("Lỗi", "Vui lòng nhập công việc!");
      return;
    }
    setTodos([...todos, task.trim()]);
    setTask("");
  };

  const handleDeleteTask = (index: number) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <LessonLayout title="Bài 4">
      <View className="flex-row items-center space-x-3 gap-3">
        <TextInput
          placeholder="Nhập công việc"
          className="border border-gray-300 rounded-md p-2.5 text-base flex-1"
          value={task}
          onChangeText={setTask}
        ></TextInput>
        <TouchableOpacity
          className="bg-blue-500 px-4 py-2 rounded-md h-full"
          onPress={handleAddTask}
        >
          <Text className="text-white font-medium">Thêm việc</Text>
        </TouchableOpacity>
      </View>

      <View className="mt-5">
        {todos.map((todo, index) => (
          <TouchableOpacity
            key={index}
            className="bg-gray-100 p-3 rounded-md mb-2 border border-gray-200"
            onPress={() => handleDeleteTask(index)}
          >
            <Text className="text-base">{todo}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </LessonLayout>
  );
}
