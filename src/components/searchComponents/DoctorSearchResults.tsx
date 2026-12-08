import { doctors } from "@/types/specialtyType";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchDoctorCard from "../home/SearchDoctorCard";

export default function DoctorSearchResults({
  specialty,
  onBack,
}: {
  specialty: string;
  onBack: () => void;
}) {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-white">
      <View className="flex-row items-center w-full gap-2 mx-2">
        <Pressable onPress={onBack}>
          <Ionicons name="arrow-forward-outline" size={25} />
        </Pressable>
        <Text className="text-2xl font-bold">عودة</Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-6"
      >
        <View className="mx-4 mt-4 min-h-[76px] flex-row-reverse items-center gap-3 rounded-2xl border border-[#E5E5E5] bg-white px-5">
          <Ionicons name="search-outline" size={25} color="#929292" />
          <Text className="flex-1 text-lefts text-[17px] text-[#9A9A9A]">
            ابحث باسم الدكتور أو المستشفى
          </Text>
        </View>
        <View className="flex-row-reverse gap-2 mx-4 mt-3">
          {[
            { label: "الترتيب", icon: "swap-vertical-outline" as const },
            { label: "التصفية", icon: "filter-outline" as const },
            { label: "الخريطة", icon: "location" as const },
          ].map((item) => (
            <View
              key={item.label}
              className="min-h-[54px] flex-1 flex-row-reverse items-center justify-center gap-2 rounded-xl border border-[#DADADA] bg-white px-2"
            >
              <Text className="text-[15px] text-[#666666]">{item.label}</Text>
              <Ionicons name={item.icon} size={19} color="#555555" />
            </View>
          ))}
        </View>

        <View className="mt-5">
          {doctors.map((doctor, index) => (
            <SearchDoctorCard
              key={doctor.name}
              doctor={doctor}
              specialty={specialty}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
