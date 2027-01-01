import { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import LaboratorySlider, { type LaboratorySlide } from "@/components/common/sliders/laboratorySlider/LaboratorySlider";
import { findAll, hasClass } from "../school/domUtils";

const clean = (value?: string) => {
  const v = (value ?? "").trim();
  return v.startsWith("{") ? "" : v;
};

const imagePath = (src: string) => (!src || /^(https?:|data:|\/)/i.test(src) ? src : `/${src}`);

export default function CmsLaboratorySlider({
  node,
  options,
}: {
  node: Element;
  options: HTMLReactParserOptions;
}) {
  const slides: LaboratorySlide[] = findAll(node, (el) => hasClass(el, "swiper-slide"))
    .map((slide) => {
      const [img] = findAll(slide, (el) => el.name === "img");
      const [title] = findAll(slide, (el) => el.name === "p");
      const text = title?.children.some((child) => child.type !== "text" || clean(child.data));

      return {
        image: imagePath(clean(img?.attribs.src)),
        imagealt: clean(img?.attribs.alt),
        title: text ? domToReact(title.children as DOMNode[], options) : "",
      };
    })
    .filter((slide) => slide.image);

  if (slides.length === 0) return <></>;

  return <LaboratorySlider slides={slides} />;
}