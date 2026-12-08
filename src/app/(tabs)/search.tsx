import DoctorSearchResults from "@/components/searchComponents/DoctorSearchResults";
import SpecialtySearchPicker from "@/components/searchComponents/SpecialtySearchPicker";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function SearchTab() {
  const router = useRouter();
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(
    null,
  );

  if (selectedSpecialty) {
    return (
      <DoctorSearchResults
        specialty={selectedSpecialty}
        onBack={() => setSelectedSpecialty(null)}
      />
    );
  }

  return (
    <SpecialtySearchPicker
      onSelectSpecialty={setSelectedSpecialty}
      onBack={() => router.back()}
    />
  );
}
