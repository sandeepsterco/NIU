import { domToReact, Element, type DOMNode } from "html-react-parser";
import AccreditationSlider, { type Accreditation } from "./AccreditationSlider";
import { findAll } from "./domUtils";

// Reads each <li> of .nba_logo from the CMS HTML and shows them in a slider
export default function SchoolAccreditations({ node }: { node: Element }) {
  const items: Accreditation[] = findAll(node, (el) => el.name === "li")
    .map((li) => {
      const [img] = findAll(li, (el) => el.name === "img");
      const [title] = findAll(li, (el) => el.name === "p");

      return {
        logo: img?.attribs.src ?? "",
        alt: img?.attribs.alt ?? "",
        title: title ? domToReact(title.children as DOMNode[]) : "",
      };
    })
    // skip unfilled {item.logo_image} placeholders
    .filter(({ logo }) => logo && !logo.startsWith("{"));

  if (items.length === 0) return <></>;

  // the wrapper keeps the .nba_logo styles and its colored line
  return (
    <div className="nba_logo">
      <AccreditationSlider items={items} />
    </div>
  );
}