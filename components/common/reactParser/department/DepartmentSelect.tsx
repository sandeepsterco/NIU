"use client";

import { useParams, useRouter } from "next/navigation";
import CustomSelect, { type Option } from "@/components/common/filterBar/CustomSelect";

export default function DepartmentSelect({ options }: { options: Option[] }) {
  const router = useRouter();
  const { department } = useParams<{ department: string }>();

  const current = options.find((option) => option.value === department);

  return <CustomSelect placeholder={current?.label ?? "Select Department"} options={options.filter((option) => option.value !== department)} value={""} onChange={(slug)=>{if(slug) router.push(`/department/${slug}`)}} />;
}