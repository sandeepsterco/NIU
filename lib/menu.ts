export const getMenuHref = (item: { overwrite_url: string | null; slug: string }) =>
  item.overwrite_url || `/${item.slug}`;

export const getMenuTarget = (item: { target_blank: number }) =>
  item.target_blank ? { target: "_blank", rel: "noopener noreferrer" } : {};