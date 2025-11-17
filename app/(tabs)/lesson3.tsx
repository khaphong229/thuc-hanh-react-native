import LessonLayout from "@/components/lesson-layout";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Lesson3Screen() {
  const URL_API = "https://api.open-meteo.com/v1/forecast";

  const URL_API_GEO = "https://geocoding-api.open-meteo.com/v1/search";

  const [city, setCity] = useState<string>("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [empty, setEmpty] = useState<boolean>(false);

  const handleFetchWeather = async ({
    lat,
    log,
  }: {
    lat: number;
    log: number;
  }) => {
    if (city.trim() === "") {
      setEmpty(true);
      return;
    }

    const res = await fetch(
      `${URL_API_GEO}?name=${city}&count=1&language=en&format=json`
    );
    const json = await res.json();
    console.log("Geocoding response:", json);

    const latInput = json.results[0].latitude;
    const logInput = json.results[0].longitude;

    await fetchApi({ lat: latInput, log: logInput });
  };

  const fetchApi = async ({ lat, log }: { lat: number; log: number }) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${URL_API}?latitude=${lat}&longitude=${log}&hourly=temperature_2m,wind_speed_10m`
      );
      const json = await res.json();
      console.log(json);

      setData(json);
    } catch (error) {
      console.log("Error fetching weather data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LessonLayout title="Bài 3">
      <View className="flex-row items-center space-x-3 gap-3">
        <TextInput
          placeholder="Nhập thành phố"
          className="border border-gray-300 rounded-md p-2.5 text-base flex-1"
          value={city}
          onChangeText={(text) => {
            setCity(text);
            setEmpty(false);
            setData(null);
          }}
        ></TextInput>
        <TouchableOpacity
          className="bg-blue-500 px-4 py-2 rounded-md h-full"
          onPress={() => {
            handleFetchWeather({ lat: 21.028511, log: 105.804817 });
          }}
        >
          <Text className="text-white font-medium">Xem thời tiết</Text>
        </TouchableOpacity>
      </View>

      {empty && (
        <Text className=" text-red-500">Vui lòng nhập tên thành phố</Text>
      )}

      {loading && (
        <Text className="mt-10 text-center">Đang tải dữ liệu...</Text>
      )}

      {!loading && data && (
        <View className="mt-10">
          <Text className="text-blue-700">Thành phố: {city}</Text>
          <Text>Nhiệt độ hiện tại: {data.hourly.temperature_2m[0]}</Text>
          <Text>Tốc độ gió: {data.hourly.wind_speed_10m[0]}</Text>
        </View>
      )}
    </LessonLayout>
  );
}
