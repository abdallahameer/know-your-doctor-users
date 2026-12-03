import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";
import { homeColors } from "./home-theme";

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  location: string;
  experience: string;
  rating: string;
}

export interface Clinic {
  id: string;
  name: string;
  location: string;
}

interface QuickActionProps {
  icon: "calendar-outline" | "medkit-outline";
  label: string;
  highlighted?: boolean;
}

export function QuickActions() {
  return (
    <View className="mt-[14px] flex-row gap-3 px-4">
      <QuickActionCard
        icon="calendar-outline"
        label="حجز موعد"
        highlighted
      />
      <QuickActionCard icon="medkit-outline" label="عيادات" />
    </View>
  );
}

function QuickActionCard({ icon, label, highlighted }: QuickActionProps) {
  return (
    <View
      accessibilityLabel={label}
      className={`min-h-[98px] flex-1 items-center justify-center gap-1 rounded-[20px] border bg-white ${
        highlighted
          ? "border-home-lightBlue bg-home-lightBlue"
          : "border-home-border"
      }`}
    >
      <Ionicons
        name={icon}
        size={34}
        color={highlighted ? homeColors.primary : homeColors.navy}
      />
      <View className="flex-row-reverse items-center gap-1">
        <Text
          className={`text-[15px] font-bold ${
            highlighted ? "text-home-primary" : "text-home-navy"
          }`}
        >
          {label}
        </Text>
        <Ionicons
          name="chevron-back"
          size={17}
          color={highlighted ? homeColors.primary : homeColors.navy}
        />
      </View>
    </View>
  );
}

interface SectionHeaderProps {
  title: string;
}

export function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <View className="mb-3 mx-[18px] flex-row-reverse items-center justify-between">
      <Text className="text-right text-[18px] font-extrabold text-home-navy">
        {title}
      </Text>
      <View className="flex-row-reverse items-center gap-0.5">
        <Ionicons name="chevron-back" size={17} color={homeColors.primary} />
        <Text className="text-[14px] font-semibold text-home-primary">
          عرض الكل
        </Text>
      </View>
    </View>
  );
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <View
      accessibilityLabel={`${doctor.name}، تقييم ${doctor.rating}`}
      className="min-h-[190px] w-28 rounded-[17px] bg-white p-[7px] shadow-sm"
    >
      <View className="h-[94px] items-center justify-center overflow-hidden rounded-[13px] bg-home-lightBlue">
        <View className="absolute top-[9px] h-[72px] w-[72px] rounded-full bg-white/70" />
        <View className="mt-4">
          <Ionicons name="person" size={54} color={homeColors.primary} />
        </View>
        <View className="absolute left-[6px] top-[6px] flex-row items-center gap-[3px] rounded-[10px] bg-white px-[6px] py-[3px]">
          <Ionicons name="star" size={13} color={homeColors.rating} />
          <Text className="text-[11px] font-bold text-home-navy">
            {doctor.rating}
          </Text>
        </View>
      </View>
      <Text
        numberOfLines={1}
        className="mt-[9px] text-right text-[12px] font-extrabold text-home-navy"
      >
        {doctor.name}
      </Text>
      <Text
        numberOfLines={1}
        className="mt-[3px] text-right text-[10px] text-home-secondary"
      >
        {doctor.specialty}
      </Text>
      <View className="mt-[7px] flex-row-reverse items-center gap-[3px]">
        <Ionicons name="location" size={13} color={homeColors.navy} />
        <Text
          numberOfLines={1}
          className="flex-1 text-right text-[10px] text-home-navy"
        >
          {doctor.location}
        </Text>
      </View>
      <Text
        numberOfLines={1}
        className="mt-1 text-right text-[9px] text-home-secondary"
      >
        {doctor.experience} خبرة
      </Text>
    </View>
  );
}

export function ClinicCard({ clinic }: { clinic: Clinic }) {
  return (
    <View
      accessibilityLabel={`${clinic.name}، ${clinic.location}`}
      className="min-h-[137px] w-[136px] rounded-[17px] bg-white p-[7px] shadow-sm"
    >
      <View className="h-[75px] items-center justify-end overflow-hidden rounded-xl bg-home-lightBlue">
        <View className="absolute right-[18px] top-[10px] h-[25px] w-[25px] rounded-full bg-white/70" />
        <View className="h-[49px] w-[94px] items-center justify-center rounded-t-[5px] bg-home-primary">
          <View className="flex-row gap-[5px]">
            <View className="h-[17px] w-3 rounded-[2px] bg-white/75" />
            <View className="h-[17px] w-3 rounded-[2px] bg-white/75" />
            <View className="h-[17px] w-3 rounded-[2px] bg-white/75" />
            <View className="h-[17px] w-3 rounded-[2px] bg-white/75" />
          </View>
          <View className="absolute top-[2px]">
            <Ionicons name="medical" size={18} color={homeColors.white} />
          </View>
        </View>
      </View>
      <Text
        numberOfLines={1}
        className="mt-[7px] text-right text-[11px] font-extrabold text-home-navy"
      >
        {clinic.name}
      </Text>
      <View className="mt-1 flex-row-reverse items-center gap-[3px]">
        <Ionicons name="location" size={13} color={homeColors.primary} />
        <Text
          numberOfLines={1}
          className="text-right text-[10px] text-home-secondary"
        >
          {clinic.location}
        </Text>
      </View>
    </View>
  );
}
