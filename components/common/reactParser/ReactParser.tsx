
import parse, { attributesToProps, domToReact, HTMLReactParserOptions, Element } from 'html-react-parser'
// import DOMPurify from 'isomorphic-dompurify'
import Image from 'next/image';
import CmsEnhancer from '../CmsEnhancer';
// import ProgramsOffered from '@/components/parser/programs-offered/ProgramsOffered';


interface ProgramsSearchParams {
    search?: string;
    level?: string;
    duration?: string;
    specialization?: string;
    type?: string;
    school?: string;
    degree?: string;
    page?:string;
}

interface ContentRendererProps {
    html: string;
    searchParams?: ProgramsSearchParams;
    data?: any;
    params?: any;
    schoolId?: number;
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
    if (/^www\./i.test(href) || /linkedin\.com/i.test(href)) return `https://${href}`;

    return href;
}

export default function ReactParser({ html, searchParams, data, params, schoolId }: ContentRendererProps ) {
    // const sanitizedHtml = DOMPurify.sanitize(html);
    const sanitizedHtml = html;
    const containerId = `cms-block-${hashString(sanitizedHtml)}`;

    const options: HTMLReactParserOptions = {
        replace(domNode) {
            if (domNode instanceof Element && domNode.attribs) {

                const emptyTags = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'blockquote'];

                if (emptyTags.includes(domNode.name)) {
                    const hasText = domNode.children.some(
                      (child) => child.type === 'text' && (child as any).data?.trim() !== ''
                    );
                    const hasElement = domNode.children.some(
                      (child) => child.type === 'tag'
                    );

                    const isPlaceholderOnly = domNode.children.every((child) => {
                        if (child.type === 'text') {
                          const text = (child as any).data?.trim() ?? '';
                          return text === '' || text.startsWith('{');
                        }
                        return false; // any tag child means it's not placeholder-only
                    });

                    if ((!hasText && !hasElement) || isPlaceholderOnly) {
                        return <></>;
                    }
                }

                if (domNode.name === 'a') {
    const rawHref = (domNode.attribs?.href || '').trim();

    const isInvalid = !rawHref || rawHref.startsWith("{") || rawHref.startsWith("javascript:");
    if (isInvalid) return <></>;

    const finalHref = normalizeHref(rawHref);
    const isExternal = /^https?:/i.test(finalHref);

    const { href: _href, ...restProps } = attributesToProps(domNode.attribs) as any;

    return (
        <a
            {...restProps}
            href={finalHref}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
            {domToReact(domNode.children as any, options)}
        </a>
    );
}

                if (domNode.name === 'li') {
                    const hasContent = domNode.children.some((child) => {
                        if (child instanceof Element) return true;
                        if (child.type === 'text') {
                            return child.data.trim().length > 0;
                        }
                        return false;
                    });

                    if (!hasContent) return <></>;

                }

                if (domNode.name === 'img') {
                    const props = attributesToProps(domNode.attribs) as any;
                    const resolvedSrc = (() => {
                        const s = props.src || '';
                        if (!s) return '';
                        if (
                            s.startsWith("http") ||
                            s.startsWith("/") ||
                            s.startsWith("data:")
                        ) return s;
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

                // if (domNode.attribs.id === "programOffered") return <ProgramsOffered searchParams={searchParams ?? {}} />;
                
                
            }
        }
    }

    return (
        <div id={containerId}>
            {parse(sanitizedHtml, options)}
            <CmsEnhancer containerId={containerId} />
        </div>
    )
}