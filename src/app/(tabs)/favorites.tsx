import { doctors } from "@/types/specialtyType";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchDoctorCard from "../../components/home/SearchDoctorCard";

export default function FavoritesTab() {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-slate-50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-6"
      >
        <Text className="px-5 pt-5 pb-3 text-right text-2xl font-bold text-[#16739B]">
          الأطباء المفضلون
        </Text>
        <View className="mt-2">
          {doctors.map((doctor) => (
            <SearchDoctorCard
              key={doctor.name}
              doctor={doctor}
              specialty="أطفال وحديثي الولادة"
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
