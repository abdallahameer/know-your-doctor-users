import Ionicons from "@react-native-vector-icons/ionicons";
import { TextInput, View } from "react-native";
import { homeColors } from "../home/home-theme";
export function DoctorSearchBar() {
  return (
    <View className="z-10 mx-4 -mt-6 mb-2 min-h-[58px] flex-row-reverse items-center gap-3 rounded-[18px] bg-white px-[18px] shadow-md">
      <Ionicons name="search-outline" size={24} color={homeColors.navy} />
      <TextInput
        accessibilityLabel="ابحث عن طبيب"
        placeholder="ابحث عن طبيب..."
        placeholderTextColor={homeColors.secondaryText}
        returnKeyType="search"
        className="flex-1 py-3 text-right text-[15px] text-home-navy"
        textAlign="right"
      />
    </View>
  );
}
