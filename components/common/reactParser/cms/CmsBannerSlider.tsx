import { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import HeroSlider, { type HeroSlide } from "@/components/common/sliders/heroSlider/HeroSlider";
import { findAll, hasClass } from "../school/domUtils";
import "@/components/pages/homepage/heroBanner/heroBanner.css";

const clean = (value?: string) => {
  const v = (value ?? "").trim();
  return v.startsWith("{") ? "" : v;
};

const hasText = (node: Element): boolean =>
  (node.children as DOMNode[]).some((child) =>
    child instanceof Element ? true : child.type === "text" && clean(child.data) !== ""
  );

export default function CmsBannerSlider({
  node,
  options,
}: {
  node: Element;
  options: HTMLReactParserOptions;
}) {
  const content = (el?: Element) =>
    el && hasText(el) ? domToReact(el.children as DOMNode[], options) : "";

  const slides: HeroSlide[] = findAll(node, (el) => hasClass(el, "swiper-slide")).map((slide) => {
    const [source] = findAll(slide, (el) => el.name === "source");
    const [img] = findAll(slide, (el) => el.name === "img");
    const [caption] = findAll(slide, (el) => hasClass(el, "caption"));
    const [subtitle] = caption ? findAll(caption, (el) => hasClass(el, "subTitle")) : [];
    const [heading] = findAll(slide, (el) => hasClass(el, "heading"));

    const desktop = clean(source?.attribs.srcset);
    const mobile = clean(img?.attribs.src);

    return {
      desktopimage: desktop || mobile,
      mobileimage: mobile || desktop,
      imagealt: clean(img?.attribs.alt),
      subTitle: content(subtitle),
      title: content(heading),
    };
  });

  if (slides.length === 0) return <></>;

  return <HeroSlider slides={slides} className="home_slide" containerClass="" />;
}