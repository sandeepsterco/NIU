import { Element, type DOMNode } from "html-react-parser";

export function hasClass(node: Element, className: string) {
  return (node.attribs?.class ?? "").split(/\s+/).includes(className);
}

// Returns every descendant element that matches (does not look inside a match)
export function findAll(node: Element, match: (el: Element) => boolean): Element[] {
  return (node.children as DOMNode[]).flatMap((child) => {
    if (!(child instanceof Element)) return [];
    return match(child) ? [child] : findAll(child, match);
  });
}
