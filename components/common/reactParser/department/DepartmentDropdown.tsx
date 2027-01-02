import apiFetch from "@/lib/api";
import DepartmentSelect from "./DepartmentSelect";

interface School {
  id: number;
  name: string;
  slug: string;
}

export default async function DepartmentDropdown() {
    const { data } = await apiFetch("schools");
    const schools: School[] = data?.data ?? [];

    const options = schools.map((school) => ({
        label: school.name.replace(/^school of\s+/i, ""),
        value: school.slug,
    }));

    return <DepartmentSelect options={options} />;
}