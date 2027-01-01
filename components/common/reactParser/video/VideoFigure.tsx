import {
  attributesToProps,
  domToReact,
  Element,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser";
import FancyboxFigure from "./FancyboxFigure";
import { findAll, hasClass } from "../school/domUtils";

// empty, or an unfilled {video_url} placeholder
const clean = (value?: string) => {
  const v = (value ?? "").trim();
  return v.startsWith("{") ? "" : v;
};

// CMS video figure: "Play Video" opens an mp4 or YouTube link in Fancybox
export default function VideoFigure({
  node,
  options,
}: {
  node: Element;
  options: HTMLReactParserOptions;
}) {
  const [source] = findAll(node, (el) => el.name === "source");
  const [holder] = findAll(node, (el) => "data-video-url" in el.attribs || "data-video" in el.attribs);

  const raw =
    clean(source?.attribs.src) ||
    clean(holder?.attribs["data-video-url"]) ||
    clean(holder?.attribs["data-video"]);
  // "uploads/a.mp4" -> "/uploads/a.mp4"
  const src = !raw || /^(https?:|\/)/i.test(raw) ? raw : `/${raw}`;
  const hasVideo = src !== "";

  return (
    <FancyboxFigure {...attributesToProps(node.attribs)}>
      {domToReact(node.children as DOMNode[], {
        replace: (child, index) => {
          if (child instanceof Element) {
            // the old popup is not needed with Fancybox
            if (child.attribs.id === "light" || child.attribs.id === "fade") return <></>;

            if (!hasVideo && hasClass(child, "vid_icons")) return <></>;

            if (hasClass(child, "play-btn")) {
              return hasVideo ? (
                <a href={src} data-fancybox className={child.attribs.class}>
                  {domToReact(child.children as DOMNode[])}
                </a>
              ) : (
                <></>
              );
            }
          }

          return options.replace?.(child, index);
        },
      })}
    </FancyboxFigure>
  );
}