import HappeningsGrid from "@/components/pages/homepage/happenings/HappeningsGrid";
import type { IMHappening } from "@/types";
import "@/styles/common.css";

export default function SchoolHappenings({ happenings }: { happenings?: IMHappening[] }) {
  if (!happenings?.length) return null;

  return <HappeningsGrid items={happenings} />;
}