import LessonLayout from "@/components/lesson-layout";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Lesson2Screen() {
  const [count, setCount] = useState<number>(0);
  return (
    <LessonLayout title="Bài 2">
      <View className="flex-1 items-center justify-center">
        <Text className="text-center">{`Bạn đã nhấn: ${count} lần`}</Text>
        <TouchableOpacity
          className="w-[100px] h-[100px] mt-10 bg-red-700 rounded-full p-3 items-center justify-center"
          onPress={() => setCount(count + 1)}
          activeOpacity={0.9}
        >
          <Text className="text-white">Nhấn tôi</Text>
        </TouchableOpacity>
      </View>
    </LessonLayout>
  );
}
