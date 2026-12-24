import type { Element } from "html-react-parser";
import LogoSlider from "@/components/pages/homepage/placement/LogoSlider";
import { findAll } from "./domUtils";

// Reads the logos out of the CMS HTML and renders them with the homepage LogoSlider
export default function SchoolLogoSlider({ node }: { node: Element }) {
  const logos = findAll(node, (el) => el.name === "img")
    .map((img) => ({ logo: img.attribs.src, alt: img.attribs.alt }))
    // skip unfilled {item.logo_image} placeholders
    .filter(({ logo }) => logo && !logo.startsWith("{"));

  if (logos.length === 0) return <></>;

  return <LogoSlider data={logos} />;
}