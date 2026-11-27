import { ROUTES, type Route } from "@/lib/routes";

export interface NavItem {
  readonly label: string;
  readonly href: Route;
  readonly group: "primary" | "legal";
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: ROUTES.home, group: "primary" },
  { label: "Privacy", href: ROUTES.privacy, group: "legal" },
  { label: "Terms", href: ROUTES.terms, group: "legal" },
  { label: "Cookies", href: ROUTES.cookies, group: "legal" },
] as const;
