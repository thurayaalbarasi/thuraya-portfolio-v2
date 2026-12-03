// Shared navigation helpers for the header and footer components.
import { site } from "@/data/site.js";

/** Remove trailing slashes ("/work/" -> "/work"), keep "/" as is. */
export const stripSlash = (path = "") => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/** True when `href` is the current page or one of its sub pages. */
export const isActivePath = (pathname = "", href = "") => {
  const current = stripSlash(pathname);
  return current === href || current.startsWith(`${href}/`);
};

/** Social links from site.js plus the email link. */
export const socialLinks = [...site.socials, { label: "Email", href: `mailto:${site.email}`, icon: "mail" }];

/** Extra attributes for links that leave the site. */
export const externalAttrs = (href = "") =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
