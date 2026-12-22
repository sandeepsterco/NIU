"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface ISchoolOption {
  id: number;
  name: string;
  slug: string;
}

export default function ProgramsToolbar({
  schools = [],
  placeholder = "Search by Program",
}: {
  schools?: ISchoolOption[];
  placeholder?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const school = searchParams.get("school") ?? "";
  const view = searchParams.get("view") ?? "grid";

  // back/forward ya clear hone par input sync rahe
  useEffect(() => {
    setSearch(searchParams.get("search") ?? "");
  }, [searchParams]);

  // baaki params (degree, etc.) same rakhta hai, sirf ek key badalta hai
  const update = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="view_toolbar">
      <form
        className="input_group"
        onSubmit={(e) => {
          e.preventDefault();
          update("search", search.trim());
        }}
      >
        <input
          type="text"
          placeholder={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" aria-label="Search">
          <img
            src="/images/icons/programs-icons-3.svg"
            alt="icons"
            className="img-fluid"
          />
        </button>
      </form>

      <div className="form_group contact_dropdown">
        <select
          className="form-select custm_select"
          aria-label="Filter by school"
          value={school}
          onChange={(e) => update("school", e.target.value)}
        >
          <option value="">All Schools</option>
          {schools.map((s) => (
            <option key={s.id} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className={`view_btn ${view === "grid" ? "active" : ""}`}
        onClick={() => update("view", "grid")}
        aria-label="Grid view"
      >
        <img src="/images/icons/programs-icons-1.svg" alt="icons" className="img-fluid" />
      </button>
      <button
        type="button"
        className={`view_btn ${view === "list" ? "active" : ""}`}
        onClick={() => update("view", "list")}
        aria-label="List view"
      >
        <img src="/images/icons/programs-icons-2.svg" alt="icons" className="img-fluid" />
      </button>
    </div>
  );
}