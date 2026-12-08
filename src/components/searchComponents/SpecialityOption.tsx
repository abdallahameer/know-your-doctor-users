import type { Specialty } from "@/types/specialtyType";
import { Image, Pressable, Text, View } from "react-native";
export default function SpecialtyOption({
  specialty,
  onSelect,
}: {
  specialty: Specialty;
  onSelect: (name: string) => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`اختيار تخصص ${specialty.name}`}
      onPress={() => onSelect(specialty.name)}
      className="min-h-[89px] flex-row-reverse items-center gap-5 border-b border-[#E6E6E6] bg-white px-7"
    >
      <View className="w-[36px] items-center">
        <Image
          source={specialty.icon}
          resizeMode="contain"
          className="h-[34px] w-[34px]"
          style={{ tintColor: "#27749B" }}
          accessible={false}
        />
        <View className="mt-1 h-[4px] w-[13px] rounded-full bg-[#B7353B]" />
      </View>
      <Text className="flex-1 text-left text-[19px] text-[#555555]">
        {specialty.name}
      </Text>
    </Pressable>
  );
}
