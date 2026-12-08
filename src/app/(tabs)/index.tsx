import { DoctorSearchBar } from "@/components/searchComponents/doctorSearchBar";
import { FlatList, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ClinicCard,
  DoctorCard,
  QuickActions,
  SectionHeader,
  type Clinic,
  type Doctor,
} from "../../components/home/HomeCards";
import { HomeHeader } from "../../components/home/HomeHeader";

const doctors: Doctor[] = [
  {
    id: "khalid",
    name: "د. خالد المطيري",
    specialty: "أخصائي الأطفال",
    location: "الدمام",
    experience: "+10 سنوات",
    rating: "4.9",
  },
  {
    id: "sara",
    name: "د. سارة القحطاني",
    specialty: "أخصائية الجلدية",
    location: "جدة",
    experience: "+12 سنة",
    rating: "4.7",
  },
  {
    id: "ahmed",
    name: "د. أحمد العتيبي",
    specialty: "أخصائي الباطنية",
    location: "الرياض",
    experience: "+15 سنة",
    rating: "4.8",
  },
];

const clinics: Clinic[] = [
  {
    id: "faisaliah",
    name: "مجمع الفيصلية الطبي",
    location: "الدمام",
  },
  {
    id: "rawdah",
    name: "مجمع الروضة الطبي",
    location: "جدة",
  },
  {
    id: "kingdom",
    name: "مستشفى المملكة",
    location: "الرياض",
  },
];

export default function Index() {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-home-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-5"
      >
        <HomeHeader />
        <DoctorSearchBar />
        <QuickActions />
        <View className="mt-[22px] ">
          <SectionHeader title="الأطباء الأعلى تقييمًا" />
          <FlatList
            data={doctors}
            horizontal
            keyExtractor={(doctor) => doctor.id}
            renderItem={({ item }) => <DoctorCard doctor={item} />}
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="px-4"
            ItemSeparatorComponent={ItemSeparator}
          />
        </View>
        <View className="mt-5">
          <SectionHeader title="أقرب العيادات إليك" />
          <FlatList
            data={clinics}
            horizontal
            keyExtractor={(clinic) => clinic.id}
            renderItem={({ item }) => <ClinicCard clinic={item} />}
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="px-4"
            ItemSeparatorComponent={ItemSeparator}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ItemSeparator() {
  return <View className="w-[9px]" />;
}
