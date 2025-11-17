import LessonLayout from "@/components/lesson-layout";
import React, { useState } from "react";
import { Text, TextInput } from "react-native";

export default function Lesson1Screen() {
  const [text, setText] = useState<string>("");
  return (
    <LessonLayout title="Bài 1">
      <TextInput
        className="border border-gray-300 rounded-md p-2.5 text-base"
        value={text}
        onChangeText={setText}
        placeholder="Nhập văn bản..."
      />
      <Text className="mt-10 text-center">{`${
        text.length === 0 ? "Chưa có nội dung" : text
      }`}</Text>
    </LessonLayout>
  );
}
