/** True when `href` is the current page or a parent section of it. */
export function isActiveHref(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
