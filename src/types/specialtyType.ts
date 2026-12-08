import { type ImageSourcePropType } from "react-native";

export type Specialty = {
  id: string;
  name: string;
  icon: ImageSourcePropType;
};

export const doctors = [
  {
    name: "دكتورة ولاء حمدي",
    title: "استشاري طب الأطفال وحديثي الولادة",
    rating: "التقييم العام من 8 زوار",
    description: "أطفال وحديثي الولادة متخصص في رعاية الأطفال وحديثي الولادة",
    location: "عين شمس: تقسيم بدر - النزهه الجديدة - جوزيف تيتو",
    price: "سعر الكشف: ٤٠٠ جنيه",
    wait: "مدة الانتظار: ١٣ دقيقة",
    initials: "و",
  },
  {
    name: "دكتور أحمد سمير إبراهيم",
    title: "أخصائي طب الأطفال",
    rating: "التقييم العام من 6 زوار",
    description: "أطفال وحديثي الولادة متخصص في الأطفال وحديثي الولادة",
    location: "مدينة نصر: شارع الطيران",
    price: "سعر الكشف: ٣٥٠ جنيه",
    wait: "مدة الانتظار: ٢٠ دقيقة",
    initials: "أ",
  },
];
