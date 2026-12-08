import { doctors } from "@/types/specialtyType";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function SearchDoctorCard({
  doctor,
  specialty,
}: {
  doctor: (typeof doctors)[number];
  specialty: string;
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View className="mb-3 overflow-hidden border-b border-[#E5E5E5] bg-white">
      <View className="flex-row gap-2 items-center justify-between bg-[#F4F7FA] px-5 py-4 ">
        <View className="flex-row items-center gap-2 w-[91%]">
          <View className="h-[58px] w-[58px] items-center justify-center rounded-full bg-[#D9EAF2]">
            <Text className="text-[27px] font-bold text-[#26779C]">
              {doctor.name[0]}
            </Text>
          </View>
          <View className="flex-col items-start flex-1 pr-3">
            <Text className="text-[19px] font-bold text-[#16739B]">
              {doctor.name}
            </Text>
            <Text className="mt-1 text-[15px] text-[#555555]">
              {doctor.title}
            </Text>
            <View className="flex-row my-1">
              {Array.from({ length: 5 }, (_, index) => (
                <Ionicons key={index} name="star" size={17} color="#F2AE23" />
              ))}
            </View>
            <Text className="text-[14px] text-[#777777]">{doctor.rating}</Text>
          </View>
        </View>
        <Pressable
          className="flex-row items-start justify-start w-full h-full"
          onPress={() => setIsFavorite((favorite) => !favorite)}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={25}
            color="#D83939"
          />
        </Pressable>
      </View>
      <View className="px-5 py-4">
        <View className="flex-row items-start gap-3 mb-3">
          <Text className="flex-1 text-left text-[16px] leading-6 text-[#555555]">
            {doctor.description.replace("أطفال وحديثي الولادة", specialty)}
          </Text>
          <Ionicons name="medical-outline" size={21} color="#3083A4" />
        </View>
        <View className="flex-row items-start gap-3 mb-2">
          <Text className="flex-1 text-left text-[15px] leading-6 text-[#555555]">
            {doctor.location}
          </Text>
          <Ionicons name="location-outline" size={21} color="#3083A4" />
        </View>
        <View className="flex-row items-center gap-3 mb-2">
          <Text className="flex-1 text-left text-[15px] text-[#555555]">
            {doctor.price}
          </Text>
          <Ionicons name="pricetag-outline" size={20} color="#3083A4" />
        </View>
        <View className="flex-row items-center gap-3 mb-4">
          <Text className="flex-1 text-left text-[15px] font-semibold text-[#53A978]">
            {doctor.wait}
          </Text>
          <Ionicons name="time-outline" size={21} color="#53A978" />
        </View>
        <View className="flex-row-reverse gap-3">
          <View className="flex-1 items-center justify-center rounded-lg bg-[#F1F2F4] px-2 py-4">
            <Text className="text-[15px] text-[#666666]">
              متاح اليوم: ٧:٠٠ م
            </Text>
          </View>
          <View className="items-center justify-center rounded-lg bg-[#D83939] px-5 py-4">
            <Text className="text-[15px] font-bold text-white">احجز الآن</Text>
          </View>
        </View>
      </View>
      <View className="flex-row items-center justify-center gap-2 border-t border-[#E9E9E9] py-4">
        <Text className="text-[15px] text-[#555555]">
          شفاء المدينة (عيادات)
        </Text>
        <Ionicons name="medical" size={16} color="#4F9B8B" />
      </View>
    </View>
  );
}
