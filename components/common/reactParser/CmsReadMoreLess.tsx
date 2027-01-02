import { attributesToProps, domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser";
import ReadMoreLess from "@/components/common/readMoreLess/ReadMoreLess";
import { findAll, hasClass } from "./school/domUtils";

export default function CmsReadMoreLess({ node, options }: { node: Element; options: HTMLReactParserOptions }) {
  const children = node.children as DOMNode[];
  const button = children.find(
    (child): child is Element => child instanceof Element && hasClass(child, "load_more")
  );

  const [label] = findAll(node, (el) => hasClass(el, "txt"));
  const text = label?.children[0]?.type === "text" ? label.children[0].data.trim() : "";

  return (
    <ReadMoreLess
      lines={Number(node.attribs["data-lines"]) || undefined}
      text={text || undefined}
      buttonProps={button ? attributesToProps(button.attribs) : { className: "load_more" }}
    >
      {domToReact(children.filter((child) => child !== button), options)}
    </ReadMoreLess>
  );
}