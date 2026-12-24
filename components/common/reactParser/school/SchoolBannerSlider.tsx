import { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import HeroSlider, { type HeroSlide } from "@/components/common/sliders/heroSlider/HeroSlider";
import { findAll, hasClass } from "./domUtils";
import "@/components/pages/homepage/heroBanner/heroBanner.css";

export default function SchoolBannerSlider({
  node,
  options,
}: {
  node: Element;
  options: HTMLReactParserOptions;
}) {
  const slides: HeroSlide[] = findAll(node, (el) => hasClass(el, "swiper-slide")).map((slide) => {
    const [source] = findAll(slide, (el) => el.name === "source");
    const [img] = findAll(slide, (el) => el.name === "img");
    const [heading] = findAll(slide, (el) => hasClass(el, "heading"));

    return {
      desktopimage: source?.attribs.srcset ?? img?.attribs.src ?? "",
      mobileimage: img?.attribs.src ?? "",
      imagealt: img?.attribs.alt ?? "",
      title: heading ? domToReact(heading.children as DOMNode[], options) : "",
    };
  });

  if (slides.length === 0) return <></>;

  return <HeroSlider slides={slides} className="soet_slider" containerClass="container-md" />;
}