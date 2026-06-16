/**
 * 전역 내비게이션(GNB) 메뉴 정의
 */

export interface NavItem {
  label: string;
  href: string;
}

export const nav: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "회사소개", href: "/about" },
  { label: "사업분야", href: "/business" },
  { label: "문의", href: "/contact" },
];
