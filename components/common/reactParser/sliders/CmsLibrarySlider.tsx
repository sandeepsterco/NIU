import { Element } from "html-react-parser";
import LibrarySlider, { type LibrarySlide } from "@/components/common/sliders/librarySlider/LibrarySlider";
import { findAll, hasClass } from "../school/domUtils";

// "images/a.webp" -> "/images/a.webp"
const toPath = (src: string) => (!src || /^(https?:|data:|\/)/i.test(src) ? src : `/${src}`);

// videoUrl="{item.video_url} {item.video}" -> jo value fill hui ho wo lo
// "{item.xxx}" fill nahi hua to empty maano
const clean = (value?: string) => {
  const v = (value ?? "").trim();
  return v.startsWith("{") ? "" : v;
};

export default function CmsLibrarySlider({ node }: { node: Element }) {
  const slides: LibrarySlide[] = findAll(node, (el) => hasClass(el, "swiper-slide"))
    .map((slide) => {
      const [figure] = findAll(slide, (el) => el.name === "figure");
      const [img] = findAll(slide, (el) => el.name === "img");
      const src = img?.attribs.src?.trim() ?? "";
      // server par "videoUrl" aur browser par "videourl" milta hai
      const attrs = figure?.attribs ?? {};

      return {
        image: src.startsWith("{") ? "" : toPath(src),
        imagealt: img?.attribs.alt ?? "",
        video: toPath(clean(attrs["data-video-url"]) || clean(attrs["data-video"])),
    };
    })
    .filter((slide) => slide.image);

  if (slides.length === 0) return <></>;

  return <LibrarySlider slides={slides} />;
}