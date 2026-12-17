"use client";

import { useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import CustomSelect, { type Option } from "./CustomSelect";

export type Filter = {
  name: string;
  placeholder: string;
  options: Option[];
};

type FilterBarProps = {
  filters: Filter[];
  className?: string;
};

export default function FilterBar({ filters, className = "" }: FilterBarProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const router = useRouter();
  const pathname = usePathname();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(
      Object.entries(values).filter(([, value]) => value)
    );
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <section className={`banner_form ${className}`}>
      <div className="container">
        <form onSubmit={handleSubmit}>
          {filters.map((filter) => (
            <div className="form_group contact_dropdown" key={filter.name}>
              <CustomSelect
                placeholder={filter.placeholder}
                options={filter.options}
                value={values[filter.name] ?? ""}
                onChange={(value) => setValues((prev) => ({ ...prev, [filter.name]: value }))}
              />
            </div>
          ))}
          <button type="submit" className="submit_btn">Apply Filter</button>
        </form>
      </div>
    </section>
  );
}