import Ionicons from "@react-native-vector-icons/ionicons";
import { Image, Text, View } from "react-native";
import { homeColors } from "./home-theme";

export function HomeHeader() {
  return (
    <View className="h-[220px] overflow-hidden bg-home-lightBlue">
      <View className="absolute inset-0 bg-home-background/40" />
      <View className="flex-1 px-5 pt-4">
        <View className="flex-row items-center justify-between">
          <Image
            source={require("../../../assets/app_images/appIcon.png")}
            resizeMode="contain"
            accessible={false}
            className="h-[42px] w-[140px]"
          />
          <View
            accessibilityLabel="الإشعارات"
            className="h-[46px] w-[46px] items-center justify-center rounded-full bg-white shadow-sm"
          >
            <Ionicons
              name="notifications-outline"
              size={23}
              color={homeColors.navy}
            />
            <View className="absolute right-[11px] top-[10px] h-[7px] w-[7px] rounded-full bg-home-cyan" />
          </View>
        </View>
        <View className="items-start mt-7">
          <Text className="text-right text-[26px] font-extrabold text-home-navy">
            أهلاً بك مجددًا
          </Text>
          <Text className="mt-[5px] text-right text-[15px] text-home-navy">
            نساعدك في العثور على أفضل الأطباء
          </Text>
        </View>
      </View>
    </View>
  );
}
