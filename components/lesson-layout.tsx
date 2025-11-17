import React from "react";
import { Text, View } from "react-native";

interface LessonLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function LessonLayout({ title, children }: LessonLayoutProps) {
  return (
    <View className="flex-1 p-5 bg-white">
      <Text className="text-2xl font-bold mb-5">{title}</Text>
      {children}
    </View>
  );
}
