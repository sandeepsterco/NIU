"use client";

import { useParams, useRouter } from "next/navigation";
import CustomSelect, { type Option } from "@/components/common/filterBar/CustomSelect";

export default function SchoolSelect({ options }: { options: Option[] }) {
  const router = useRouter();
  const { school } = useParams<{ school: string }>();

  const current = options.find((option) => option.value === school);

  return <CustomSelect placeholder={current?.label ?? "Select School"} options={options.filter((option) => option.value !== school)} value={""} onChange={(slug)=>{if(slug) router.push(`/school/${slug}`)}} />;
}