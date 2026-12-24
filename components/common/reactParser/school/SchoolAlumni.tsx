import AlumniSlider from "@/components/pages/homepage/alumni/AlumniSlider";
import type { IAlumniStudent } from "@/types";
import "@/styles/common.css";

export default function SchoolAlumni({ alumni }: { alumni?: IAlumniStudent[] }) {
  if (!alumni?.length) return null;

  return (
    <div className="alumni_slidewrap">
      <AlumniSlider alumni={alumni} />
    </div>
  );
}