import { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import NssTabs, { type NssTab } from "@/components/common/nssTabs/NssTabs";
import { findAll, hasClass } from "./school/domUtils";

// "{item.xxx}" fill nahi hua to empty maano
const clean = (value?: string) => {
  const v = (value ?? "").trim();
  return v.startsWith("{") ? "" : v;
};

const textOf = (node: Element): string =>
  (node.children as DOMNode[])
    .map((child) => (child.type === "text" ? child.data : child instanceof Element ? textOf(child) : ""))
    .join("");

export default function CmsNssTabs({ node, options }: { node: Element; options: HTMLReactParserOptions }) {
  const [content] = findAll(node, (el) => hasClass(el, "nss-content"));
  const buttons = findAll(node, (el) => hasClass(el, "nav-link"));

  const tabs: NssTab[] = findAll(node, (el) => hasClass(el, "tab-pane")).map((pane, index) => {
    const [img] = findAll(pane, (el) => el.name === "img");
    const src = clean(img?.attribs.src);

    return {
      title: buttons[index] ? clean(textOf(buttons[index])) : "",
      image: !src || /^(https?:|data:|\/)/i.test(src) ? src : `/${src}`,
      imagealt: clean(img?.attribs.alt),
    };
  });

  return <NssTabs content={content ? domToReact([content], options) : null} tabs={tabs} />;
}