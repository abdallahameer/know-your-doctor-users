import { DoctorSearchBar } from "@/components/searchComponents/doctorSearchBar";
import SpecialtyOption from "@/components/searchComponents/SpecialityOption";
import type { Specialty } from "@/types/specialtyType";
import Ionicons from "@react-native-vector-icons/ionicons";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const popularSpecialties: Specialty[] = [
  {
    id: "dermatology",
    name: "جلدية",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/dermatology.png"),
  },
  {
    id: "dentistry",
    name: "اسنان",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/devices/odontology.png"),
  },
  {
    id: "psychiatry",
    name: "نفسي",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/psychology.png"),
  },
  {
    id: "pediatrics",
    name: "اطفال وحديثي الولادة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/pediatrics.png"),
  },
  {
    id: "neurology",
    name: "مخ واعصاب",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/body/neurology.png"),
  },
  {
    id: "orthopedics",
    name: "عظام",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/orthopaedics.png"),
  },
  {
    id: "gynecology",
    name: "نساء وتوليد",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/gynecology.png"),
  },
  {
    id: "ent",
    name: "انف واذن وحنجرة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/ears-nose_and_throat.png"),
  },
  {
    id: "cardiology",
    name: "قلب واوعية دموية",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/cardiology.png"),
  },
  {
    id: "internal-medicine",
    name: "باطنة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/devices/stethoscope.png"),
  },
  {
    id: "interventional-radiology",
    name: "الآشعة التداخلية",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/devices/xray.png"),
  },
];

const specialties: Specialty[] = [
  {
    id: "liver",
    name: "كبد",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/hepatology.png"),
  },
  {
    id: "kidneys",
    name: "كلى",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/nephrology.png"),
  },
  {
    id: "radiology-centers",
    name: "مراكز أشعة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/radiology.png"),
  },
  {
    id: "urology",
    name: "مسالك بولية",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/urology.png"),
  },
  {
    id: "labs",
    name: "معامل تحاليل",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/biochemistry-laboratory.png"),
  },
  {
    id: "general-practice",
    name: "ممارسة عامة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/people/doctor.png"),
  },
  {
    id: "speech-therapy",
    name: "نطق وتخاطب",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/people/speech-language_therapy.png"),
  },
  {
    id: "endocrinology",
    name: "سكر وغدد صماء",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/endocrinology.png"),
  },
  {
    id: "audiology",
    name: "سمعيات",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/devices/hearing-aid.png"),
  },
  {
    id: "pulmonology",
    name: "صدر وجهاز تنفسي",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/respirology.png"),
  },
  {
    id: "family-medicine",
    name: "طب الأسرة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/people/people.png"),
  },
  {
    id: "geriatrics",
    name: "طب المسنين",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/geriatrics.png"),
  },
  {
    id: "veterinary",
    name: "طب بيطري",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/zoonoses/animal-cow.png"),
  },
  {
    id: "osteopathy",
    name: "طب تقويمي",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/body/joints.png"),
  },
  {
    id: "pain-management",
    name: "علاج الآلام",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/pain-managment.png"),
  },
  {
    id: "physiotherapy",
    name: "علاج طبيعي واصابات ملاعب",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/physical-therapy.png"),
  },
  {
    id: "ophthalmology",
    name: "عيون",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/opthalmology.png"),
  },
  {
    id: "bariatric-surgery",
    name: "جراحة سمنة ومناظير",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/conditions/overweight.png"),
  },
  {
    id: "general-surgery",
    name: "جراحة عامة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/general-surgery.png"),
  },
  {
    id: "spine-surgery",
    name: "جراحة عمود فقري",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/body/spine.png"),
  },
  {
    id: "cardiothoracic-surgery",
    name: "جراحة قلب وصدر",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/devices/ecmo.png"),
  },
  {
    id: "neurosurgery",
    name: "جراحة مخ واعصاب",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/people/neuro-surgery.png"),
  },
  {
    id: "gastroenterology",
    name: "جهاز هضمي ومناظير",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/gastroenterology.png"),
  },
  {
    id: "allergy-immunology",
    name: "حساسية ومناعة",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/conditions/allergies.png"),
  },
  {
    id: "ivf",
    name: "حقن مجهري واطفال انابيب",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/people/fetus.png"),
  },
  {
    id: "andrology",
    name: "ذكورة وعقم",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/body/testicles.png"),
  },
  {
    id: "rheumatology",
    name: "روماتيزم",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/rheumatology.png"),
  },
  {
    id: "hematology",
    name: "امراض دم",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/body/blood-cells.png"),
  },
  {
    id: "oncology",
    name: "اورام",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/oncology.png"),
  },
  {
    id: "weight-loss",
    name: "تخسيس وتغذية",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/nutrition/nutrition.png"),
  },
  {
    id: "pediatric-surgery",
    name: "جراحة اطفال",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/people/pediatric-surgery.png"),
  },
  {
    id: "cancer-surgery",
    name: "جراحة أورام",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/conditions/cancerous-cell_nuclei.png"),
  },
  {
    id: "vascular-surgery",
    name: "جراحة اوعية دموية",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/specialties/vascular-surgery.png"),
  },
  {
    id: "plastic-surgery",
    name: "جراحة تجميل",
    icon: require("../../../node_modules/healthicons/public/icons/png/outline/symbols/skin-layers.png"),
  },
];

export default function SpecialtySearchPicker({
  onSelectSpecialty,
  onBack,
}: {
  onSelectSpecialty: (name: string) => void;
  onBack: () => void;
}) {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-white">
      <View className="flex-1">
        <View className="w-full gap-10">
          <View className="w-full flex-row items-center gap-3">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="رجوع"
              onPress={onBack}
            >
              <Ionicons
                name="arrow-forward-outline"
                size={24}
                color="#111111"
              />
            </Pressable>
            <Text className="text-[22px] font-bold text-[#333333]">
              ابحث عن دكتور
            </Text>
          </View>
          <DoctorSearchBar />
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="pb-4"
        >
          <Text className="px-6 pb-2 pt-7 text-left text-[19px] font-bold text-[#333333]">
            التخصصات الأكثر اختيارا
          </Text>
          <FlatList
            data={popularSpecialties}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SpecialtyOption
                specialty={item}
                onSelect={onSelectSpecialty}
              />
            )}
            scrollEnabled={false}
            initialNumToRender={popularSpecialties.length}
          />
          <Text className="px-6 pb-2 pt-7 text-right text-[19px] font-bold text-[#333333]">
            التخصصات
          </Text>
          <FlatList
            data={specialties}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SpecialtyOption
                specialty={item}
                onSelect={onSelectSpecialty}
              />
            )}
            scrollEnabled={false}
            initialNumToRender={specialties.length}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
