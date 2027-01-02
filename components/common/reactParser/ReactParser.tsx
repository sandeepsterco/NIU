import parse, {
  attributesToProps,
  domToReact,
  HTMLReactParserOptions,
  Element,
} from "html-react-parser";
// import DOMPurify from 'isomorphic-dompurify'
import Image from "next/image";
import CmsEnhancer from "../CmsEnhancer";
import ProgramDetailCard from "./programs/ProgramDetailCard";
import SchoolBannerSlider from "./school/SchoolBannerSlider";
import {findAll, hasClass } from "./school/domUtils";
import SchoolDropdown from "./school/SchoolDropdown";
import Counter from "../Counter";
import SchoolDepartments from "./school/SchoolDepartments";
import SchoolInfo from "./school/SchoolInfo";
import SchoolPlacements from "./school/SchoolPlacements";
import SchoolLogoSlider from "./school/SchoolLogoSlider";
import SchoolAlumni from "./school/SchoolAlumni";
import SchoolHappenings from "./school/SchoolHappenings";
import SchoolWall from "./school/SchoolWall";
import LeadershipsData from "./school/LeadershipsData";
import VideoFigure from "./video/VideoFigure";
import SchoolAccreditations from "./school/SchoolAccreditations";
import SchoolFacilities from "./school/SchoolFacilities";
import SchoolResearch from "./school/SchoolResearch";
import CmsBannerSlider from "./cms/CmsBannerSlider";
import CmsLaboratorySlider from "./sliders/CmsLaboratorySlider";
import CmsLibrarySlider from "./sliders/CmsLibrarySlider";
import CampusStack from "../campusStack/CampusStack";
import CmsNssTabs from "./CmsNssTabs";
import ContactList from "./cms/ContactList";
import ContactusForm from "./cms/ContactusForm";
import DepartmentDropdown from "./department/DepartmentDropdown";
import CmsReadMoreLess from "./CmsReadMoreLess";
import DepartmentHomePrograms from "./department/DepartmentHomePrograms";
import DepartmentHomeFaculty from "./department/DepartmentHomeFaculty";

interface ProgramsSearchParams {
  search?: string;
  level?: string;
  duration?: string;
  specialization?: string;
  type?: string;
  school?: string;
  degree?: string;
  page?: string;
}

interface ContentRendererProps {
  html: string;
  searchParams?: ProgramsSearchParams;
  data?: any;
  params?: any;
  schoolId?: number;
}

// Ye tags khud content hain, children na hone par bhi rakhne hain
const MEDIA_TAGS = new Set([
  "img", "picture", "video", "audio", "iframe", "svg", "canvas",
  "input", "select", "textarea", "hr", "embed", "object",
]);

// Ye tags bina children ke bhi hatane hain (original logic jaisa)
const TEXT_TAGS = new Set([
  "h1", "h2", "h3", "h4", "h5", "h6", "p", "blockquote", "li",
]);

function isPlaceholderText(text: string): boolean {
  const t = text.trim();
  return t === "" || t.startsWith("{");
}

// true = is node ko DOM mein render nahi karna
function isEmptyNode(node: any): boolean {
  if (node.type === "comment") return true;
  if (node.type === "text") return isPlaceholderText(node.data ?? "");
  if (node.type !== "tag") return false; // script/style etc. as it is

  const name: string = node.name;

  if (name === "br") return true;
  if (name === "img") return !(node.attribs?.src ?? "").trim();

  if (name === "a") {
    const href = (node.attribs?.href ?? "").trim();
    // invalid href wala link hatao
    if (!href || href.startsWith("{") || href.startsWith("javascript:")) {
      return true;
    }
    return false;
  }

  if (MEDIA_TAGS.has(name)) return false;

  const children: any[] = node.children ?? [];

  if (children.length === 0) return TEXT_TAGS.has(name);

  return children.every(isEmptyNode);
}



function hashString(str: string): string {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(36);
}

function normalizeHref(raw: string): string {
  const href = raw.trim();

  // already absolute / special / internal anchors
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(href)) return href;

  // bare email -> mailto
  if (/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(href)) return `mailto:${href}`;

  // external link without protocol (www.xxx.com / linkedin.com/in/xxx)
  if (/^www\./i.test(href) || /linkedin\.com/i.test(href))
    return `https://${href}`;

  return href;
}

export default function ReactParser({
  html,
  searchParams,
  data,
  params,
  schoolId,
}: ContentRendererProps) {
  // const sanitizedHtml = DOMPurify.sanitize(html);
  const sanitizedHtml = html;
  const containerId = `cms-block-${hashString(sanitizedHtml)}`;

  const options: HTMLReactParserOptions = {
    replace(domNode) {
      if (domNode instanceof Element && domNode.attribs) {
        if (isEmptyNode(domNode)) return <></>;

        if (hasClass(domNode, "soet_slider")) {
          return <SchoolBannerSlider node={domNode} options={options} />;
        }

        if (hasClass(domNode, "depcse_slider")) {
          return <SchoolBannerSlider node={domNode} options={options} />;
        }

        if (hasClass(domNode, "counter") && domNode.attribs["data-target"]){
          const { "data-count": start, "data-target": target } = domNode.attribs;

          return (
            <div {...attributesToProps(domNode.attribs)}>
              {domToReact(domNode.children as any, {
                replace: (child) =>
                  child instanceof Element && hasClass(child, "num") ? (
                    <Counter start={Number(start ?? 0)} target={target} />
                  ) : undefined,
              })}
            </div>
          );
        }

        if (hasClass(domNode, "nba_logo")) {
          return <SchoolAccreditations node={domNode} />;
        }

        if (hasClass(domNode, "home_slide")) {
          return <CmsBannerSlider node={domNode} options={options} />;
        }

        if (hasClass(domNode, "laboratory_slider")) {
          return <CmsLaboratorySlider node={domNode} options={options} />;
        }

        if (domNode.name === "figure" && findAll(domNode, (el) => hasClass(el, "play-btn")).length) {
          return <VideoFigure node={domNode} options={options} />;
        }

        if (hasClass(domNode, "acadmic_lib_slider")) {
            return <CmsLibrarySlider node={domNode} />;
          }

        if (hasClass(domNode, "campus_life") && findAll(domNode, (el) => hasClass(el, "campus_wrapper")).length) {
          return (
            <CampusStack {...attributesToProps(domNode.attribs)}>
              {domToReact(domNode.children as any, options)}
            </CampusStack>
          );
        }

        if (hasClass(domNode, "nss-sec-grid")) {
          return <CmsNssTabs node={domNode} options={options} />;
        }

        if (domNode.attribs.id === "school_dropdown") {
          return <SchoolDropdown />;
        }

        if (domNode.attribs.id === "department_dropdown") {
          return <DepartmentDropdown />;
        }

        if (domNode.attribs.id === "school_departments") {
          return <SchoolDepartments data={data?.data?.modular?.departments ?? []} />;
        }

        if (domNode.attribs.id === "school_mail_info") {
          return <SchoolInfo />;
        }

        if (domNode.attribs.id === "school_placements") {
          return <SchoolPlacements placements={data?.data?.modular?.placements} />;
        }

        if (hasClass(domNode, "soetplcmnt_logo")) {
          return <SchoolLogoSlider node={domNode} />;
        }

        if (domNode.attribs.id === "school_alumni") {
          return <SchoolAlumni alumni={data?.data?.modular?.alumni} />;
        }

        if (domNode.attribs.id === "school_happenings") {
          return <SchoolHappenings happenings={data?.data?.modular?.happenings} />;
        }

        if (domNode.attribs.id === "school_social_wall") {
          return <SchoolWall />;
        }

        if (domNode.attribs.id === "leaderships_grid") {
          return <LeadershipsData />;
        }

        if (domNode.attribs.id === "school_facilities") {
          return <SchoolFacilities facilities={data?.data?.modular?.facilities} />;
        }

        if (domNode.attribs.id === "school_research") {
          return <SchoolResearch research={data?.data?.modular?.research} />;
        }

        if (domNode.attribs.id === "contact_list") {
          return <ContactList />;
        }

        if (domNode.attribs.id === "contact_form") {
          return <ContactusForm />;
        }

        if (domNode.attribs.id === "department_home_programs") {
          return <DepartmentHomePrograms programs={data?.data?.modular?.programs} />;
        }

        if (domNode.attribs.id === "department_home_faculty") {
          return <DepartmentHomeFaculty faculty={data?.data?.modular?.faculty} />;
        }

        if (hasClass(domNode, "read_more_less")) {
          return <CmsReadMoreLess node={domNode} options={options} />;
        }
        
        const emptyTags = [
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
          "p",
          "blockquote",
        ];

        if (emptyTags.includes(domNode.name)) {
          const hasText = domNode.children.some(
            (child) =>
              child.type === "text" && (child as any).data?.trim() !== "",
          );
          const hasElement = domNode.children.some(
            (child) => child.type === "tag",
          );

          const isPlaceholderOnly = domNode.children.every((child) => {
            if (child.type === "text") {
              const text = (child as any).data?.trim() ?? "";
              return text === "" || text.startsWith("{");
            }
            return false; // any tag child means it's not placeholder-only
          });

          if ((!hasText && !hasElement) || isPlaceholderOnly) {
            return <></>;
          }
        }

        if (domNode.name === "a") {
          const rawHref = (domNode.attribs?.href || "").trim();

          const isInvalid =
            !rawHref ||
            rawHref.startsWith("{") ||
            rawHref.startsWith("javascript:");
          if (isInvalid) return <></>;

          const finalHref = normalizeHref(rawHref);
          const isExternal = /^https?:/i.test(finalHref);

          const { href: _href, ...restProps } = attributesToProps(
            domNode.attribs,
          ) as any;

          return (
            <a
              {...restProps}
              href={finalHref}
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {domToReact(domNode.children as any, options)}
            </a>
          );
        }

        if (domNode.name === "li") {
          const hasContent = domNode.children.some((child) => {
            if (child instanceof Element) return true;
            if (child.type === "text") {
              return child.data.trim().length > 0;
            }
            return false;
          });

          if (!hasContent) return <></>;
        }

        if (domNode.name === "img") {
          const props = attributesToProps(domNode.attribs) as any;
          const resolvedSrc = (() => {
            const s = props.src || "";
            if (!s) return "";
            if (
              s.startsWith("http") ||
              s.startsWith("/") ||
              s.startsWith("data:")
            )
              return s;
            return "/" + s;
          })();

          if (!resolvedSrc) return <></>;

          const parsedWidth =
            props.width && !isNaN(parseInt(props.width as string, 10))
              ? parseInt(props.width as string, 10)
              : undefined;
          const parsedHeight =
            props.height && !isNaN(parseInt(props.height as string, 10))
              ? parseInt(props.height as string, 10)
              : undefined;

          if (!parsedWidth || !parsedHeight) {
            const { src: _src, width: _w, height: _h, ...rest } = props;
            return (
              <img
                {...rest}
                src={resolvedSrc}
                alt={props.alt || ""}
                // loading="lazy"
                // decoding="async"
                style={{ ...(props.style || {}) }}
              />
            );
          }

          return (
            <Image
              {...props}
              src={resolvedSrc}
              alt={props.alt || ""}
              width={parsedWidth}
              height={parsedHeight}
              style={{ ...(props.style || {}) }}
            />
          );
        }

        if (domNode.attribs.id === "program_detail_card") return <ProgramDetailCard params={params} searchParams={searchParams ?? {}} data={data} />;
      }

      
    },
  };

  return (
    <div id={containerId}>
      {parse(sanitizedHtml, options)}
      <CmsEnhancer containerId={containerId} />
    </div>
  );
}
