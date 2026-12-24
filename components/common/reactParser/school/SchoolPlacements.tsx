import PlacementSlider from "@/components/pages/homepage/placement/PlacementSlider";
import type { IMPlacement } from "@/types";

export default function SchoolPlacements({ placements }: { placements?: IMPlacement[] }) {
  if (!placements?.length) return null;

  return (
    <div className="container max-container" data-aos="fade-up" data-aos-duration="800">
      <PlacementSlider placements={placements} />
    </div>
  );
}